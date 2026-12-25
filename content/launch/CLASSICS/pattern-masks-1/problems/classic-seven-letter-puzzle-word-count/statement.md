The school library keeps a list of `w` words from its new books. Every week the librarian pins `p` puzzles on the board. A puzzle is a string of 7 different letters.

A word **fits** a puzzle when both of these are true:

- the word contains the **first letter** of the puzzle, and
- every letter of the word is one of the 7 letters of the puzzle.

A letter may be used in a word any number of times. The same word may be on the list more than once, and each copy is counted.

**For every puzzle, find how many words of the list fit it.**

Write the function `countWords(words, puzzles)` (in Python and C: `count_words`) that returns one count for each puzzle, in order.
