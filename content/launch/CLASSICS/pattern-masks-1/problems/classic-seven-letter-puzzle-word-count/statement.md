For each seven-letter puzzle, count the words of a list that fit it. There are `w` words and `p` puzzles. A puzzle is a string of 7 different letters.

A word **fits** a puzzle when both of these are true:

- the word contains the **first letter** of the puzzle, and
- every letter of the word is one of the 7 letters of the puzzle.

A letter may be used in a word any number of times. The same word may be on the list more than once, and each copy is counted.

**For every puzzle, find how many words of the list fit it.**

Write the function `countWords(words, puzzles)` (in Python and C: `count_words`) that returns one count for each puzzle, in order.
