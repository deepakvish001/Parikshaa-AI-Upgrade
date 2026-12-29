For each word, say whether its letters appear in order inside one very long string of small letters, the banner.

A word **can be read on the banner from left to right** if you can pick letters of the banner, in their order, with any gaps between them, and they spell the word. One letter of the banner can be picked only once for a word.

**For every word, say `Y` if it can be read this way and `N` if it cannot.** Each word starts again from the left end of the banner.

Write the function `hiddenWords(banner, words)` (in Python and C: `hidden_words`) that returns one letter, `Y` or `N`, for each word, in order.
