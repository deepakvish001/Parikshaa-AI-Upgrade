In a hostel in Pune, Kabir and Ishaan pass secret notes at night so that the warden cannot read them. Their code is simple: every letter is written as **the next letter of the alphabet**. So `a` is written as `b`, `b` as `c`, and so on.

The alphabet has no letter after `z`, so they **wrap round**: `z` is written as `a`.

You get one word `s` of lowercase letters. **Print the word in their secret code.**

Write two small functions:

- `nextLetter(c)` returns the letter after `c`, with `a` after `z`;
- `shiftWord(s)` returns a new word in which every letter of `s` is replaced by `nextLetter` of it.

The program around them reads the word and prints what `shiftWord` returns. The word always has at least 1 letter, and the answer has the same length as the word.
