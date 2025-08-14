const carousel = document.querySelector('.carousel');
const dots = document.querySelectorAll('.nav-dot');
const reviewCards = document.querySelectorAll('.review-card');

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideIndex = dot.getAttribute('data-slide');
        const cardWidth = reviewCards[0].offsetWidth;
        const gap = 25;

        carousel.scrollTo({
            left: slideIndex * (cardWidth + gap),
            behavior: 'smooth'
        });

        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
    });
});

carousel.addEventListener('scroll', () => {
    const cardWidth = reviewCards[0].offsetWidth;
    const gap = 25;
    const currentIndex = Math.round(carousel.scrollLeft / (cardWidth + gap));
    dots.forEach(d => d.classList.remove('active'));
    if (dots[currentIndex]) {
        dots[currentIndex].classList.add('active');
    }
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    console.log('Form Submitted!', formData);
    alert('Thank you for your message! Check the console for the form data.');

    contactForm.reset();
});

// Hire Me Modal
const openModalBtn = document.querySelector('.open-modal');
const hireMeModal = document.getElementById('hireMeModal');
const closeModalBtn = hireMeModal.querySelector('.modal-close-btn');
const modalOverlay = hireMeModal.querySelector('.modal-overlay');

const openModal = () => {
    hireMeModal.classList.add('visible');
    document.body.classList.add('modal-open');
};

const closeModal = () => {
    hireMeModal.classList.remove('visible');
    document.body.classList.remove('modal-open');
};

openModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
});

closeModalBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

const hireMeForm = document.getElementById('hireMeForm');
hireMeForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const hireData = {
        email: document.getElementById('modal-email').value,
        message: document.getElementById('modal-message').value
    };
    console.log('Hire me form submitted!', hireData);
    alert('Thank you for your inquiry!');
    hireMeForm.reset();
    closeModal();
});

// Recommendation Modal
const recommendationCards = document.querySelectorAll('.review-card');
const recModal = document.getElementById('recommendationModal');
const recModalCloseBtn = recModal.querySelector('.modal-close-btn');
const recModalOverlay = recModal.querySelector('.modal-overlay');

const recModalRating = recModal.querySelector('.rating');
const recModalTitle = recModal.querySelector('h3');
const recModalText = recModal.querySelector('.full-text');
const recModalImg = recModal.querySelector('.reviewer img');
const recModalName = recModal.querySelector('.reviewer-info h4');
const recModalJob = recModal.querySelector('.reviewer-info p');

recommendationCards.forEach(card => {
    card.addEventListener('click', () => {
        const rating = card.querySelector('.rating').innerHTML;
        const title = card.querySelector('h3').innerText;
        const text = card.querySelector('p').innerText;
        const imgSrc = card.querySelector('.reviewer img').src;
        const name = card.querySelector('.reviewer-info h4').innerText;
        const job = card.querySelector('.reviewer-info p').innerText;

        recModalRating.innerHTML = rating;
        recModalTitle.innerText = title;
        recModalText.innerText = text;
        recModalImg.src = imgSrc;
        recModalImg.alt = name;
        recModalName.innerText = name;
        recModalJob.innerText = job;

        recModal.classList.add('visible');
        document.body.classList.add('modal-open');
    });
});

const closeRecModal = () => {
    recModal.classList.remove('visible');
    document.body.classList.remove('modal-open');
};

recModalCloseBtn.addEventListener('click', closeRecModal);
recModalOverlay.addEventListener('click', closeRecModal);

// Project Modal
const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const projModalCloseBtn = projectModal.querySelector('.modal-close-btn');
const projModalOverlay = projectModal.querySelector('.modal-overlay');

const projModalImg = projectModal.querySelector('.project-modal-img');
const projModalTitle = projectModal.querySelector('.project-modal-details h3');
const projModalDesc = projectModal.querySelector('.project-modal-details p');
const projModalTags = projectModal.querySelector('.project-modal-details .tags');

projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const imgSrc = card.querySelector('img').src;
        const title = card.querySelector('.project-card-content h3').innerText;
        const desc = card.querySelector('.project-card-content p').innerText;
        const tagsHTML = card.querySelector('.tags').innerHTML;

        projModalImg.src = imgSrc;
        projModalTitle.innerText = title;
        projModalDesc.innerText = desc;
        projModalTags.innerHTML = tagsHTML;

        projectModal.classList.add('visible');
        document.body.classList.add('modal-open');
    });
});

const closeProjModal = () => {
    projectModal.classList.remove('visible');
    document.body.classList.remove('modal-open');
};

projModalCloseBtn.addEventListener('click', closeProjModal);
projModalOverlay.addEventListener('click', closeProjModal);


// --- NEW: Hamburger Menu Toggle ---
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('menu-is-open');
            navToggle.classList.toggle('menu-is-open');
        });
    }

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('menu-is-open')) {
                mainNav.classList.remove('menu-is-open');
                navToggle.classList.remove('menu-is-open');
            }
        });
    });
});