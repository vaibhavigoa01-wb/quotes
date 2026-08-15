/* =========================================
   QUOTE DATA
========================================= */

// Array containing 16 quotes

const quotes = [

    // ===== MOTIVATION =====

    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "Motivation"
    },

    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi",
        category: "Motivation"
    },

    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela",
        category: "Motivation"
    },

    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery",
        category: "Motivation"
    },


    // ===== TECHNOLOGY =====

    {
        text: "Any sufficiently advanced technology is indistinguishable from magic.",
        author: "Arthur C. Clarke",
        category: "Technology"
    },

    {
        text: "Technology is best when it brings people together.",
        author: "Matt Mullenweg",
        category: "Technology"
    },

    {
        text: "The great growling engine of change is technology.",
        author: "Alvin Toffler",
        category: "Technology"
    },

    {
        text: "The science of today is the technology of tomorrow.",
        author: "Edward Teller",
        category: "Technology"
    },


    // ===== SUCCESS =====

    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
        category: "Success"
    },

    {
        text: "Success usually comes to those who are too busy to be looking for it.",
        author: "Henry David Thoreau",
        category: "Success"
    },

    {
        text: "Success is walking from failure to failure with no loss of enthusiasm.",
        author: "Winston Churchill",
        category: "Success"
    },

    {
        text: "The secret of success is to do the common thing uncommonly well.",
        author: "John D. Rockefeller Jr.",
        category: "Success"
    },


    // ===== HUMOR =====

    {
        text: "I am not lazy. I am on energy-saving mode.",
        author: "Unknown",
        category: "Humor"
    },

    {
        text: "A day without laughter is a day wasted.",
        author: "Charlie Chaplin",
        category: "Humor"
    },

    {
        text: "I always arrive late at the office, but I make up for it by leaving early.",
        author: "Charles Lamb",
        category: "Humor"
    },

    {
        text: "Life is short. Smile while you still have teeth.",
        author: "Mallory Hopkins",
        category: "Humor"
    }

];


/* =========================================
   DOM ELEMENTS
========================================= */

const quoteText =
    document.getElementById(
        "quoteText"
    );

const quoteAuthor =
    document.getElementById(
        "quoteAuthor"
    );

const quoteCategory =
    document.getElementById(
        "quoteCategory"
    );

const category =
    document.getElementById(
        "category"
    );

const searchInput =
    document.getElementById(
        "searchInput"
    );

const newQuoteBtn =
    document.getElementById(
        "newQuoteBtn"
    );

const copyBtn =
    document.getElementById(
        "copyBtn"
    );

const copyMessage =
    document.getElementById(
        "copyMessage"
    );

const resultCount =
    document.getElementById(
        "resultCount"
    );


/* =========================================
   CURRENT QUOTE
========================================= */

let currentQuote = null;


/* =========================================
   GET FILTERED QUOTES
========================================= */

function getFilteredQuotes() {

    const selectedCategory =
        category.value;

    const searchValue =
        searchInput.value
            .trim()
            .toLowerCase();


    return quotes.filter(
        function (quote) {

            // Category condition

            const categoryMatch =
                selectedCategory === "All" ||
                quote.category ===
                selectedCategory;


            // Search condition

            const searchMatch =
                quote.text
                    .toLowerCase()
                    .includes(searchValue)

                ||

                quote.author
                    .toLowerCase()
                    .includes(searchValue)

                ||

                quote.category
                    .toLowerCase()
                    .includes(searchValue);


            // Both conditions must be true

            return (
                categoryMatch &&
                searchMatch
            );

        }
    );

}


/* =========================================
   SHOW RANDOM QUOTE
========================================= */

function showRandomQuote() {

    const filteredQuotes =
        getFilteredQuotes();


    /* -----------------------------------------
       No Results
    ----------------------------------------- */

    if (
        filteredQuotes.length === 0
    ) {

        quoteText.textContent =
            "No quotes found.";

        quoteAuthor.textContent =
            "Try another keyword or category.";

        quoteCategory.textContent =
            "No Results";

        resultCount.textContent =
            "No matching quotes found.";

        currentQuote = null;

        return;

    }


    /* -----------------------------------------
       Pick Random Quote
    ----------------------------------------- */

    const randomIndex =
        Math.floor(
            Math.random() *
            filteredQuotes.length
        );


    currentQuote =
        filteredQuotes[randomIndex];


    /* -----------------------------------------
       Display Quote
    ----------------------------------------- */

    quoteText.textContent =
        currentQuote.text;

    quoteAuthor.textContent =
        "— " +
        currentQuote.author;

    quoteCategory.textContent =
        currentQuote.category;


    /* -----------------------------------------
       Result Count
    ----------------------------------------- */

    resultCount.textContent =

        `Showing ${filteredQuotes.length}
        quote${filteredQuotes.length !== 1 ? "s" : ""}
        from your selection`;

}


/* =========================================
   NEW QUOTE BUTTON
========================================= */

newQuoteBtn.addEventListener(
    "click",
    function () {

        showRandomQuote();

    }
);


/* =========================================
   CATEGORY FILTER
========================================= */

category.addEventListener(
    "change",
    function () {

        showRandomQuote();

    }
);


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener(
    "input",
    function () {

        showRandomQuote();

    }
);


/* =========================================
   COPY QUOTE
========================================= */

copyBtn.addEventListener(
    "click",
    async function () {

        // Don't copy if there is no quote

        if (!currentQuote) {

            return;

        }


        const textToCopy =

            `"${currentQuote.text}"\n\n` +

            `— ${currentQuote.author}`;


        try {

            // Copy to clipboard

            await navigator.clipboard.writeText(
                textToCopy
            );


            // Show success message

            showCopyMessage();


        } catch (error) {

            /*
                Fallback for browsers where
                Clipboard API is unavailable.
            */

            fallbackCopy(textToCopy);

        }

    }
);


/* =========================================
   SHOW COPY MESSAGE
========================================= */

function showCopyMessage() {

    copyMessage.classList.add(
        "show"
    );


    // Hide after 2 seconds

    setTimeout(
        function () {

            copyMessage.classList.remove(
                "show"
            );

        },
        2000
    );

}


/* =========================================
   FALLBACK COPY
========================================= */

function fallbackCopy(text) {

    const textarea =
        document.createElement(
            "textarea"
        );


    textarea.value = text;

    document.body.appendChild(
        textarea
    );

    textarea.select();

    document.execCommand(
        "copy"
    );

    document.body.removeChild(
        textarea
    );


    showCopyMessage();

}


/* =========================================
   INITIAL QUOTE
========================================= */

showRandomQuote();