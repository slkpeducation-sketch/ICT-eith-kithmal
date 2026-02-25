document.addEventListener('DOMContentLoaded', () => {
    // Output Current Year
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Generate Grade Sections
    const gradesContainer = document.getElementById('grades-container');
    const grades = [6, 7, 8, 9, 10, 11];

    const generateResourceCard = (type, title, description, grade) => {
        let typeClass, labelClass, btnText;
        if (type === 'tute') { 
            typeClass = 'tute'; 
            labelClass = 'Tute'; 
            btnText = 'Download Tute'; 
        } else if (type === 'unit') { 
            typeClass = 'unit'; 
            labelClass = 'Unit Paper'; 
            btnText = 'Download Paper'; 
        } else { 
            typeClass = 'past'; 
            labelClass = 'Past Paper'; 
            btnText = 'Download Past Paper'; 
        }

        return `
            <div class="resource-card ${typeClass}" data-type="${typeClass}">
                <span class="resource-type-label">${labelClass}</span>
                <h3>${title}</h3>
                <p>${description}</p>
                <button class="btn-download" onclick="alert('Downloading ${title} for Grade ${grade}... Your download will begin shortly.')">
                    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    ${btnText}
                </button>
            </div>
        `;
    };

    if (gradesContainer) {
        grades.forEach(grade => {
            const section = document.createElement('section');
            section.id = `grade${grade}`;
            section.className = `tab-content`;
            
            section.innerHTML = `
                <div class="grade-header fade-up">
                    <h2>Grade ${grade} <span class="gradient-text">Resources</span></h2>
                    <p>Curated learning materials tailored for Grade ${grade} ICT syllabus.</p>
                </div>
                
                <div class="grade-filters fade-up">
                    <button class="filter-btn active" data-filter="all">All Materials</button>
                    <button class="filter-btn" data-filter="tute">Tutes</button>
                    <button class="filter-btn" data-filter="unit">Unit Papers</button>
                    <button class="filter-btn" data-filter="past">Past Papers</button>
                </div>
                
                <div class="resource-grid fade-up" id="grid-grade${grade}">
                    ${generateResourceCard('tute', 'Unit 1: Introduction to ICT', 'Comprehensive notes covering the basics of computing, hardware and software principles.', grade)}
                    ${generateResourceCard('unit', 'Unit 1: Evaluation Paper', 'Test your knowledge on Unit 1 concepts. Includes structured and multiple-choice questions.', grade)}
                    ${generateResourceCard('tute', 'Unit 2: Operating Systems', 'Detailed dive into OS functions, file management, and system utility.', grade)}
                    ${generateResourceCard('unit', 'Unit 2: Evaluation Paper', 'Assess your understanding of operating systems effectively.', grade)}
                    ${generateResourceCard('past', `1st Term Exam - ${new Date().getFullYear() - 2}`, 'Previous year first term examination paper with marking scheme.', grade)}
                    ${generateResourceCard('past', `2nd Term Exam - ${new Date().getFullYear() - 2}`, 'Previous year second term examination paper with marking scheme.', grade)}
                </div>
            `;
            gradesContainer.appendChild(section);

            // Filter logic
            const filters = section.querySelectorAll('.filter-btn');
            const cards = section.querySelectorAll('.resource-card');

            filters.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Update active button state
                    filters.forEach(f => f.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filter = btn.getAttribute('data-filter');
                    
                    cards.forEach(card => {
                        if (filter === 'all' || card.getAttribute('data-type') === filter) {
                            card.style.display = 'block';
                            // Restart animation for smooth transitions
                            card.style.animation = 'none';
                            card.offsetHeight; // force reflow
                            card.style.animation = 'fadeUp 0.5s ease forwards';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        });
    }

    // Tab Switching Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class
            btn.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if(targetContent) {
                targetContent.classList.add('active');
                // Restart animation
                targetContent.style.animation = 'none';
                targetContent.offsetHeight; // Reflow
                targetContent.style.animation = 'fadeUp 0.6s ease forwards';
            }

            // Close mobile nav on click
            if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
            
            // Scroll neatly to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
});
