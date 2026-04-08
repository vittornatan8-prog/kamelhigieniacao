
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const toTop = document.getElementById('toTop');
    const faqItems = document.querySelectorAll('.faq-item');
    const revealElements = document.querySelectorAll('.reveal');
    const navLinks = document.querySelectorAll('.nav-links a');

    const closeMenu = () => {
      nav.classList.remove('mobile-open');
      mobileOverlay.classList.remove('show');
      
    };

    const openMenu = () => {
      nav.classList.add('mobile-open');
      mobileOverlay.classList.add('show');
      
    };

    menuBtn?.addEventListener('click', () => {
      const isOpen = nav.classList.contains('mobile-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileOverlay?.addEventListener('click', closeMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(faq => faq.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    });

    window.addEventListener('scroll', () => {
      if (window.scrollY > 450) {
        toTop.classList.add('show');
      } else {
        toTop.classList.remove('show');
      }
    });

    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const activateLink = () => {
      const scrollY = window.pageYOffset;
      sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector('.nav-links a[href*=' + sectionId + ']');
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link?.classList.add('active');
        } else {
          link?.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', activateLink);
    activateLink();
  