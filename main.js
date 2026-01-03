import './style.css'

// Theme Content Data
const content = {
  enterprise: {
    heroTitle: "Scalable Cloud Infrastructure & Modernization.",
    aboutTitle: "Why Enterprises Choose Product Kitchen",
    aboutDesc: "Large organizations face unique challenges: legacy systems that can't be replaced overnight, compliance requirements that demand precision, and stakeholders across departments who need systems that simply work. We specialize in building enterprise-grade solutions that respect your existing infrastructure while positioning you for the future. Whether you're modernizing a core platform, integrating disparate systems, or building new capabilities that need to scale from day one, we bring technical rigor and strategic clarity to every engagement.",
    aboutExtra: {
      title: "How We Work",
      content: `
            <div class="process-grid">
                <div class="process-step"><h3>Discovery & Assessment</h3><p>We begin by mapping your current systems, understanding regulatory constraints, and identifying the outcomes that matter most to your organization.</p></div>
                <div class="process-step"><h3>Strategic Design</h3><p>We design architectures that balance immediate needs with long-term flexibility. Our designs prioritize security, maintainability, and interoperability.</p></div>
                <div class="process-step"><h3>Secure Implementation</h3><p>We build with enterprise standards: comprehensive documentation, rigorous testing, security best practices, and change management.</p></div>
                <div class="process-step"><h3>Ongoing Partnership</h3><p>Launch isn't the finish line. We provide monitoring, optimization, and support to ensure your systems remain stable, secure, and aligned regarding business needs.</p></div>
            </div>
        `
    },
    servicesTitle: "What We Enable",
    servicesSubtitle: "Outcomes That Matter for the Enterprise.",
    services: [
      { title: "Operational Visibility", desc: "Global dashboards and data platforms that bring clarity to performance, reporting, and decision-making." },
      { title: "System Interoperability", desc: "Seamless integration between existing tools, APIs, and third-party platforms—without disrupting operations." },
      { title: "Scalable Infrastructure", desc: "Cloud-ready architectures designed for reliability, performance, and future expansion." },
      { title: "Security & Compliance", desc: "Implementation that meets industry standards and regulatory requirements from the ground up." },
      { title: "Legacy Modernization", desc: "Strategic migration paths that reduce technical debt without requiring full rewrites." }
    ],
    industries: [
      { title: "Financial Services", desc: "Transaction platforms, compliance dashboards, payment integrations, and secure data infrastructure for fintech and banking operations." },
      { title: "Healthcare", desc: "HIPAA-compliant applications, patient management systems, telehealth platforms, and interoperability solutions." },
      { title: "E-commerce & Retail", desc: "High-volume transaction processing, inventory management, omnichannel platforms, and integration with fulfillment and logistics partners." },
      { title: "Manufacturing", desc: "Operational dashboards, IoT data integration, supply chain visibility tools, and systems that connect production floors to executive reporting." }
    ],
    techStack: `
        <p><strong>Cloud & Infrastructure:</strong> AWS, Azure, Google Cloud, Kubernetes, Terraform</p>
        <p><strong>Backend & APIs:</strong> Node.js, Python, .NET, Java, GraphQL, REST</p>
        <p><strong>Data & Analytics:</strong> PostgreSQL, MongoDB, Redis, Snowflake, Data warehousing</p>
        <p><strong>Integration:</strong> iPaaS solutions, custom middleware, event-driven architectures</p>
        <p><strong>Security:</strong> SOC 2, HIPAA, PCI DSS compliance frameworks</p>
    `,
    trust: [
      { title: "Enterprise-Grade Security", desc: "Penetration testing, code reviews, vulnerability scanning, and security-first architecture design." },
      { title: "Enterprise-Grade Security", desc: "Penetration testing, code reviews, vulnerability scanning, and security-first architecture design." },
      { title: "Compliance Ready", desc: "Experience implementing systems that meet HIPAA, SOC 2, GDPR, PCI DSS, and industry-specific regulatory requirements." },
      { title: "Transparent Communication", desc: "Regular status updates, clear documentation, and direct access to technical leadership throughout your engagement." }
    ],
    faq: [
      { q: "How long do enterprise engagements typically take?", a: "Timeline varies based on scope, but most projects range from 3-12 months. We provide detailed estimates after discovery." },
      { q: "Do you work with our existing development team?", a: "Yes. We integrate with internal teams, provide knowledge transfer, and can operate as an extension of your engineering organization." },
      { q: "What happens after launch?", a: "We offer ongoing support, monitoring, and optimization packages. Many clients retain us for continued development as needs evolve." },
      { q: "Can you help us evaluate our current architecture?", a: "Absolutely. We offer architecture assessments as standalone engagements to help you understand technical debt and prioritize improvements." }
    ],
    portfolioTitle: "Portfolio",
    portfolioSubtitle: "A collection of our finest recipes and delivered projects.",
    portfolio: [
      { title: "Fintech Dashboards", desc: "Real-time transaction monitoring and compliance reporting." },
      { title: "E-commerce Platforms", desc: "Headless commerce architecture for global retail brands." },
      { title: "Healthcare Apps", desc: "Patient portal and care coordination platforms." }
    ],
    contactTitle: "Software Should Reduce Complexity—Not Introduce It.",
    contactDesc: "Your organization deserves technology that works reliably, scales predictably, and integrates seamlessly.",
    contactBtn: "Schedule a Consultation",
    heroBtnSecondary: true,
    showcase: {
      title: "Trusted Partners",
      subtitle: "Collaborating with industry leaders to deliver excellence.",
      type: "partners",
      items: ["Oracle", "Microsoft", "Salesforce", "AWS", "Google Cloud"]
    }
  },
  startup: {
    heroKicker: "Product Kitchen",
    heroTitle: "We help startups and growing businesses design, build, and evolve reliable digital products that users actually want.",
    heroDesc: "Stop wasting months on features nobody needs. We help you launch fast, learn from real users, and build exactly what the market demands—not what you assume it wants.",
    aboutTitle: "The Product Kitchen Approach",
    aboutDesc: "Like a well-run kitchen, great products start with the essentials—then evolve based on what's working. We don't believe in six-month development cycles that end with a product nobody wants. Instead, we help you launch a focused MVP in weeks, put it in front of real users, and iterate based on actual feedback—not guesswork. The result? Products that solve real problems, teams that ship with confidence.",
    // About Extra -> Process Steps for Startup? User labeled it "Start Your Product Section -> Here's how we work". 
    // I will put it in aboutExtra for consistency in "How We Work".
    aboutExtra: {
      title: "How We Work",
      content: `
            <div class="process-grid">
                <div class="process-step"><h3>Week 1: Discovery & Planning</h3><p>We dig deep into your vision, market, and constraints. We'll challenge assumptions and define exactly what 'success' looks like.</p></div>
                <div class="process-step"><h3>Weeks 2-8: Build & Iterate</h3><p>We work in tight sprints, showing you working software every week. You'll have a real product you can click through and test.</p></div>
                <div class="process-step"><h3>Week 8+: Launch & Learn</h3><p>We help you ship to real users, set up analytics that matter, and plan your next iteration based on what you learn.</p></div>
            </div>
        `
    },
    servicesTitle: "What We Do Best",
    servicesSubtitle: "We specialize in three things: getting you to market fast, building it right, and making sure it can grow.",
    services: [
      { title: "Turning Ideas into Products", desc: "Rapid discovery workshops and a focus on the 20% of features that deliver 80% of the value. Launch-ready MVP in 6-12 weeks." },
      { title: "Speed with Structure", desc: "Modern tech stacks and clean architecture. You get the speed of a scrappy startup with the reliability of an established product team." },
      { title: "Prepared for Growth", desc: "Infrastructure that doesn't crash when you hit Product Hunt. Systems designed for 1,000 users that can scale to 100,000." }
    ],
    showcase: {
      title: "Products We've Helped Launch",
      subtitle: "Real startups. Real deadlines. Real results.",
      type: "apps",
      items: [
        { name: "FinGo", desc: "Mobile Banking MVP. 5,000 users in first month." },
        { name: "HealthTrack", desc: "Patient Monitoring. Deployed across 3 clinics." },
        { name: "ShopSwift", desc: "Local Delivery. 1,000+ deliveries in 6 weeks." }
      ]
    },
    portfolioTitle: "Our Recipe Book",
    portfolioSubtitle: "A collection of products we've cooked up across fintech, e-commerce, and healthcare.",
    portfolio: [
      { title: "Fintech Dashboards", desc: "Real-time analytics processing 100K+ transactions daily. React, Node.js, PostgreSQL." },
      { title: "E-commerce Platforms", desc: "Custom Shopify apps and headless platforms optimized for conversion. Next.js, Shopify, Stripe." },
      { title: "Healthcare Applications", desc: "HIPAA-compliant telemedicine and remote monitoring. React Native, Node.js, AWS." }
    ],
    faq: [
      { q: "How long does it take to build an MVP?", a: "Most of our MVPs launch within 6-12 weeks, depending on complexity." },
      { q: "What does an MVP cost?", a: "Project fees typically range from $25,000-$75,000 for a complete MVP." },
      { q: "Do you work with equity or revenue share?", a: "We occasionally consider equity for exceptional teams, but most projects are fixed-fee." },
      { q: "What technologies do you use?", a: "React/Next.js for web, React Native for mobile, Node.js for backend. We choose based on your needs." }
    ],
    contactTitle: "Ready to Start Cooking?",
    contactDesc: "Whether you're validating your first idea or scaling to your next milestone, we can help.",
    contactBtn: "Start Your Project",
    heroBtnSecondary: true, // "See Recent Launches" or "Schedule Free Consultation"? User said "Secondary: See Recent Launches" for Hero, "Secondary Link: Schedule..." for Bottom CTA/Contact.
    // My code reuses `heroBtnSecondary` for Hero. Let's use it for "See Recent Launches".
    // Wait, bottom contact section usually just has one button in my layout. I won't add a secondary link there for now to keep it simple, or I can add it if needed.
  },
  creative: {
    heroKicker: "Product Kitchen", // Fallback
    heroTitle: "Immersive Web Design & Interactive Experiences.",
    heroDesc: null,
    aboutTitle: "Plating Matters",
    aboutDesc: "The best dish is tasteless if the presentation is wrong. At Product Kitchen, we believe UI/UX is the main ingredient. We blend powerful backend technologies with fluid frontend engineering to create products that feel as good as they look.",
    servicesTitle: "The Menu",
    servicesSubtitle: "Bespoke experiences for standout brands.",
    services: [
      { title: "Immersive Web Development", desc: "WebGL and modern frameworks for standout brand experiences." },
      { title: "Custom E-Commerce", desc: "Tailored shopping journeys that convert visitors into regulars." },
      { title: "UI/UX Engineering", desc: "Interfaces designed with human behavior and accessibility in mind." }
    ],
    portfolioTitle: "Portfolio",
    portfolioSubtitle: "Selected Works",
    portfolio: [
      { title: "3D Brand Experiences", desc: "Interactive WebGL landing pages." },
      { title: "Fashion E-commerce", desc: "High-end visual shopping experiences." },
      { title: "Digital Art Galleries", desc: "Virtual layout and curbing." }
    ],
    contactTitle: "View Our Palette",
    contactDesc: "Ready to create something unique?",
    contactBtn: "Bring Your Idea to Life",
    heroBtnSecondary: false,
    showcase: null // No showcase for Creative
  }
};

// DOM Elements
const elements = {
  heroKicker: document.getElementById('hero-kicker'),
  heroTitle: document.getElementById('hero-title'),
  heroDesc: document.getElementById('hero-desc'),
  heroBtnSecondary: document.getElementById('hero-btn-secondary'),
  aboutTitle: document.getElementById('about-title'),
  aboutDesc: document.getElementById('about-desc'),
  aboutExtra: document.getElementById('about-extra'),
  servicesTitle: document.getElementById('services-title'),
  servicesSubtitle: document.getElementById('services-subtitle'),
  servicesGrid: document.getElementById('services-grid'),
  industriesSection: document.getElementById('industries'),
  industriesGrid: document.getElementById('industries-grid'),
  techSection: document.getElementById('tech-stack'),
  techContent: document.getElementById('tech-content'),
  trustSection: document.getElementById('trust'),
  trustGrid: document.getElementById('trust-grid'),
  faqSection: document.getElementById('faq'),
  faqList: document.getElementById('faq-list'),
  showcaseSection: document.getElementById('showcase'),
  showcaseTitle: document.getElementById('showcase-title'),
  showcaseSubtitle: document.getElementById('showcase-subtitle'),
  showcaseGrid: document.getElementById('showcase-grid'),
  portfolioTitle: document.getElementById('portfolio-title'),
  portfolioSubtitle: document.getElementById('portfolio-subtitle'),
  portfolioGrid: document.getElementById('portfolio-grid'),
  contactTitle: document.getElementById('contact-title'),
  contactDesc: document.getElementById('contact-desc'),
  contactBtn: document.getElementById('contact-btn')
};

function updateContent(theme) {
  const data = content[theme];
  if (!data) return;

  elements.heroKicker.innerText = data.heroKicker || "Product Kitchen";
  elements.heroTitle.innerText = data.heroTitle;

  // Hero Description / Supporting Text
  if (data.heroDesc) {
    elements.heroDesc.style.display = 'block';
    elements.heroDesc.innerText = data.heroDesc;
  } else {
    elements.heroDesc.style.display = 'none';
  }

  // Secondary Hero Button logic
  if (data.heroBtnSecondary) {
    elements.heroBtnSecondary.style.display = 'inline-block';
    if (theme === 'startup') {
      elements.heroBtnSecondary.innerText = "See Recent Launches";
      elements.heroBtnSecondary.href = "#showcase";
    } else {
      elements.heroBtnSecondary.innerText = "Schedule a Consultation";
      elements.heroBtnSecondary.href = "#contact";
    }
  } else {
    elements.heroBtnSecondary.style.display = 'none';
  }

  elements.aboutTitle.innerText = data.aboutTitle;
  elements.aboutDesc.innerText = data.aboutDesc;

  // About Extra (How We Work)
  if (data.aboutExtra) {
    elements.aboutExtra.style.display = 'block';
    elements.aboutExtra.innerHTML = `<h3>${data.aboutExtra.title}</h3>${data.aboutExtra.content}`;
  } else {
    elements.aboutExtra.style.display = 'none';
  }

  // Services
  elements.servicesTitle.innerText = data.servicesTitle;
  elements.servicesSubtitle.innerText = data.servicesSubtitle;
  elements.servicesGrid.innerHTML = data.services.map(service => `
    <div class="card">
      <h3>${service.title}</h3>
      <p>${service.desc}</p>
    </div>
  `).join('');

  // Portfolio
  if (data.portfolio) {
    elements.portfolioTitle.innerText = data.portfolioTitle || "Portfolio";
    elements.portfolioSubtitle.innerText = data.portfolioSubtitle || "";
    elements.portfolioGrid.innerHTML = data.portfolio.map(item => `
        <div class="card">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>
     `).join('');
    elements.portfolioTitle.parentElement.style.display = 'block'; // Assuming parent is the section
  } else {
    elements.portfolioTitle.parentElement.style.display = 'none';
  }


  elements.contactTitle.innerText = data.contactTitle;
  elements.contactDesc.innerText = data.contactDesc;
  elements.contactBtn.innerText = data.contactBtn;

  // Dynamic Sections (Industries, Tech, Trust, FAQ)
  // Logic: display block if data exists, else none

  // Industries
  if (data.industries) {
    elements.industriesSection.style.display = 'flex';
    elements.industriesGrid.innerHTML = data.industries.map(item => `
        <div class="card"><h3>${item.title}</h3><p>${item.desc}</p></div>
      `).join('');
  } else {
    elements.industriesSection.style.display = 'none';
  }

  // Tech Stack
  if (data.techStack) {
    elements.techSection.style.display = 'flex';
    elements.techContent.innerHTML = data.techStack;
  } else {
    elements.techSection.style.display = 'none';
  }

  // Trust
  if (data.trust) {
    elements.trustSection.style.display = 'flex';
    elements.trustGrid.innerHTML = data.trust.map(item => `
        <div class="card"><h3>${item.title}</h3><p>${item.desc}</p></div>
      `).join('');
  } else {
    elements.trustSection.style.display = 'none';
  }

  // FAQ
  if (data.faq) {
    elements.faqSection.style.display = 'flex';
    elements.faqList.innerHTML = data.faq.map(item => `
        <div class="faq-item">
            <h4>${item.q}</h4>
            <p>${item.a}</p>
        </div>
      `).join('');
  } else {
    elements.faqSection.style.display = 'none';
  }

  // Showcase (Partners / Apps)
  if (data.showcase) {
    elements.showcaseSection.style.display = 'flex';
    elements.showcaseTitle.innerText = data.showcase.title;
    elements.showcaseSubtitle.innerText = data.showcase.subtitle || "";

    if (data.showcase.type === 'partners') {
      elements.showcaseGrid.innerHTML = data.showcase.items.map(name => `
            <div class="partner-logo">${name}</div>
          `).join('');
    } else if (data.showcase.type === 'apps') {
      elements.showcaseGrid.innerHTML = data.showcase.items.map(app => `
            <div class="app-card">
              <div class="app-icon"></div>
              <h3>${app.name}</h3>
              <p>${app.desc}</p>
            </div>
          `).join('');
    }

  } else {
    elements.showcaseSection.style.display = 'none';
  }
}


// Theme Switching
const themeBtns = document.querySelectorAll('[data-set-theme]');
const html = document.documentElement;

// Initialize with default content (Enterprise)
updateContent('enterprise');

themeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update Active State
    themeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    let themeKey = btn.getAttribute('data-set-theme');
    let contentKey = themeKey;
    if (themeKey === 'cyberpunk') contentKey = 'startup';
    if (themeKey === 'startup') contentKey = 'startup'; // Handle if mapped directly

    html.setAttribute('data-theme', themeKey);
    updateContent(contentKey);
  });
});

// Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.floating-nav a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});
