**Print the word `s` with every letter replaced by the next letter of the alphabet, with `a` after `z`.**

So `a` becomes `b`, `b` becomes `c`, and `z` wraps round to `a`. `s` has only lowercase letters.

Write two functions:

- `nextLetter(c)` returns the letter after `c`, with `a` after `z`;
- `shiftWord(s)` returns a new word in which every letter is replaced by `nextLetter` of it.

The surrounding program prints what `shiftWord` returns. The word has at least 1 letter, and the answer has the same length.
