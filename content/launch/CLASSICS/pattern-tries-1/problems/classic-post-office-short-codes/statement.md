The parcel desk of a post office writes long notes on its slips. To save space, the clerk keeps a list of **short codes**.

A code **fits** a word if the word begins with that code. For example, `par` fits `parcel` and `par`, but it does not fit `pa` or `spare`.

**Replace every word of the note by the shortest code that fits it. A word that no code fits stays as it is.**

Write the function `shortenWords(codes, words)` (in Python and C: `shorten_words`). It gets the list of codes and the words of the note in order. It returns the new words. In C it changes the words in place.
