document.addEventListener("DOMContentLoaded", function () {
    const tl = gsap.timeline();

    // Text and Emoji Animations
    tl.from(".main-text", {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    })
        .from(".sub-text", {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        }, "<0.3")
        .from(".emojis .emoji", {
            scale: 0,
            rotation: 360,
            stagger: 0.1,
            duration: 0.8,
            ease: "back.out(1.7)"
        }, "-=0.5")

    // Balloons Animations
    gsap.to(".balloon", {
        y: "random(-100, -50)", // Random float animation
        duration: "random(5, 8)",
        stagger: {
            each: 0.5,
            from: "random"
        },
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });
    gsap.from("#special-message h2", { y: -50, opacity: 0, duration: 1, ease: "power2.out" });
    gsap.from("#special-message p", { y: 30, opacity: 0, duration: 1, delay: 0.5, ease: "power2.out" });
    gsap.from("#special-message .bg-pink-200", { scale: 0.8, opacity: 0, duration: 1, delay: 1, ease: "back.out(1.7)" });

    // Ribbons Generation and Animation
    const ribbonsContainer = document.querySelector('.ribbons-container');
    const ribbonColors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];

    function createRibbon() {
        const ribbon = document.createElement('div');
        ribbon.classList.add('ribbon');
        ribbon.style.left = `${Math.random() * 100}%`;
        ribbon.style.background = `linear-gradient(to bottom, transparent, ${ribbonColors[Math.floor(Math.random() * ribbonColors.length)]})`;
        ribbonsContainer.appendChild(ribbon);

        gsap.to(ribbon, {
            y: "120vh",
            rotation: "random(-45, 45)",
            duration: "random(8, 15)",
            ease: "linear",
            delay: "random(0, 5)",
            repeat: -1,
            onRepeat: () => {
                ribbon.style.left = `${Math.random() * 100}%`;
                ribbon.style.background = `linear-gradient(to bottom, transparent, ${ribbonColors[Math.floor(Math.random() * ribbonColors.length)]})`;
            }
        });
    }

    for (let i = 0; i < 30; i++) {
        createRibbon();
    }

    // Scroll Down button animation
    gsap.to(".scroll-down-btn", {
        y: 10,
        opacity: 1,
        duration: 0.8,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut",
        delay: tl.duration() + 1
    });
});

// ===== Section 2: Lux Masonry + Lightbox + Animations (Optimized) =====
(function () {
    const grid = document.querySelector('.memories-grid');
    const items = Array.from(document.querySelectorAll('.memory-item'));
    const gap = 18;

    // Add caption overlay to each item (if not present)
    items.forEach((it, idx) => {
        if (!it.querySelector('.memory-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'memory-overlay';
            overlay.innerHTML = `<div class="caption">Memory ${idx + 1}</div><div class="year">2025</div>`;
            it.appendChild(overlay);
        }
    });

    // Wait for all images to load before doing the masonry layout
    const imgs = grid.querySelectorAll('img');
    let loaded = 0;
    imgs.forEach(img => {
        if (img.complete) { loaded++; }
        else img.addEventListener('load', () => { loaded++; if (loaded === imgs.length) layoutAndAnimate(); });
        img.addEventListener('error', () => { loaded++; if (loaded === imgs.length) layoutAndAnimate(); });
    });
    if (imgs.length === loaded) layoutAndAnimate();

    // Responsive columns logic
    function columnsCount() {
        if (window.innerWidth >= 1100) return 3;
        if (window.innerWidth >= 700) return 2;
        return 1;
    }

    // Main function to perform layout and trigger animations
    function layoutAndAnimate() {
        const cols = columnsCount();
        const containerWidth = grid.clientWidth;
        const colW = (containerWidth - (cols - 1) * gap) / cols;
        const colHeights = new Array(cols).fill(0);

        // Apply basic styles first
        items.forEach(it => {
            it.style.width = (cols === 1) ? '100%' : `${colW}px`;
            it.style.position = (cols === 1) ? 'relative' : 'absolute';
            gsap.set(it, { clearProps: "x,y,rotationX,rotationY,transform" });
            gsap.set(it.querySelector('img'), { clearProps: "x,y,scale" });
        });

        if (cols > 1) {
            // Masonry layout for large screens
            items.forEach(it => {
                const h = it.offsetHeight;
                const minH = Math.min(...colHeights);
                const colIndex = colHeights.indexOf(minH);
                const x = colIndex * (colW + gap);
                const y = colHeights[colIndex];
                gsap.set(it, { x: x, y: y });
                colHeights[colIndex] += h + gap;
            });
            grid.style.height = Math.max(...colHeights) + 'px';
        } else {
            // Flex column layout for mobile
            grid.style.height = 'auto';
        }
    }

    // Initial layout and on resize
    window.addEventListener('resize', layoutAndAnimate);

    // --- GSAP Animations (Optimized) ---

    // Initial entrance animation
    gsap.from(items, {
        y: 60, opacity: 0, scale: 0.96, duration: 1, stagger: 0.08, ease: "power3.out",
        scrollTrigger: {
            trigger: ".memories-grid",
            start: "top 85%"
        }
    });

    // Card hover animation (subtle parallax)
    items.forEach(it => {
        const img = it.querySelector('img');
        const overlay = it.querySelector('.memory-overlay');

        // Yahan main problem solve ki hai, mousemove ab card ko pakarr kar nahi rakhega
        it.addEventListener('mouseenter', () => {
            gsap.to(img, { x: 0, y: 0, scale: 1.05, duration: 0.5, ease: 'power3.out' });
            gsap.to(overlay, { y: '0%', duration: 0.35, ease: 'power2.out' });
        });

        it.addEventListener('mousemove', e => {
            const rect = it.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(it, { rotationY: px * 4, rotationX: -py * 4, duration: 0.6, ease: 'power3.out' });
            gsap.to(img, { x: px * -6, y: py * -6, scale: 1.05, duration: 0.6, ease: 'power3.out' });
        });

        it.addEventListener('mouseleave', () => {
            gsap.to(it, { rotationY: 0, rotationX: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
            gsap.to(img, { x: 0, y: 0, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
            gsap.to(overlay, { y: '100%', duration: 0.35, ease: 'power2.out' });
        });
    });

    // ===== Lightbox modal (no changes here, looks good) =====
    const modal = document.createElement('div');
    modal.className = 'mem-modal';
    modal.innerHTML = `
    <div class="backdrop" tabindex="-1"></div>
    <div class="box" role="dialog" aria-modal="true">
      <button class="modal-close" aria-label="Close">✕</button>
      <button class="modal-prev" aria-label="Previous">◀</button>
      <button class="modal-next" aria-label="Next">▶</button>
      <img src="" alt="Memory big">
    </div>`;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('img');
    const btnClose = modal.querySelector('.modal-close');
    const btnPrev = modal.querySelector('.modal-prev');
    const btnNext = modal.querySelector('.modal-next');
    const backdrop = modal.querySelector('.backdrop');
    let currentIndex = 0;

    function openModal(idx) {
        currentIndex = idx;
        const src = items[idx].querySelector('img').getAttribute('src');
        modalImg.src = src;
        modal.classList.add('open');
        gsap.fromTo('.mem-modal .box', { scale: 0.95, y: 30, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.1)' });
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        gsap.to('.mem-modal .box', {
            scale: 0.95, y: 30, opacity: 0, duration: 0.3, onComplete: () => {
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }
    function showNext(dir = 1) {
        currentIndex = (currentIndex + dir + items.length) % items.length;
        modalImg.src = items[currentIndex].querySelector('img').src;
    }

    items.forEach((it, idx) => {
        it.addEventListener('click', (e) => {
            openModal(idx);
        });
    });
    btnClose.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    btnPrev.addEventListener('click', () => showNext(-1));
    btnNext.addEventListener('click', () => showNext(1));
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') showNext(-1);
        if (e.key === 'ArrowRight') showNext(1);
    });

})();


document.addEventListener('DOMContentLoaded', function () {
    const scrollDownBtn = document.querySelector('.scroll-down-btn');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const targetSection = document.getElementById('special-message');
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
});



// Send Wish Button functionality
document.querySelector('.send-wish-btn').addEventListener('click', function () {
    const message = "Happy Birthday, Harmain! 🎉🎂";
    const url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(message);
    window.open(url, '_blank');
});


