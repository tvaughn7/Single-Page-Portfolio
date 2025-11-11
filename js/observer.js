// Get all section elements to observe
const myListOfItems = document.querySelectorAll('section');

// Get all images to animate
const images = document.querySelectorAll('section img');

// Get all text elements to animate
const textElements = document.querySelectorAll('section h1, section h2, section p');

const observerOptions = {
    root: null,
    //alters the viewport. negative values decrease the size.
    rootMargin: '0px 0px -20px 0px',
    //0 is barely showing, 1 is fully showing
    threshold: 0.5
  }

// Options for image animations
const imageObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
}

// Options for text animations
const textObserverOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.2
}

// AllItems is a list of all elements being watched
const myObserver = new IntersectionObserver(allItems => {
    allItems.forEach(singleItem => {
        if (singleItem.isIntersecting){
            hiliteNav(singleItem.target)
        }
    })
}, observerOptions)

// Observer for image animations
const imageObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    })
}, imageObserverOptions)

// Observer for text animations
const textObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    })
}, textObserverOptions)

// function to hilight the current navigation items
function hiliteNav(x) {
	document.querySelector('.active').classList.remove('active');
	let theid = x.getAttribute('id');
	let newActiveLink = document.querySelector(`[href="#${theid}"]`)
	newActiveLink.parentElement.classList.add('active');
}

//call the function for each element in the list
myListOfItems.forEach(item => {
    myObserver.observe(item)
});

// Observe all images for animations
images.forEach(img => {
    imageObserver.observe(img);
});

// Observe all text elements for animations
textElements.forEach(text => {
    textObserver.observe(text);
});
