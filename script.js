document.addEventListener('DOMContentLoaded', () => {

    const sections = document.querySelectorAll('.swipe-section');

    const observerOptions = {
        root: document.querySelector('.swipe-container'),
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Optional: remove class if you want animation to re-trigger on re-visit
                // entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Initial check (in case first section doesn't trigger immediately)
    sections[0].classList.add('active');

});
