A telegraph clerk has one old tape `s` of lowercase letters. She uses it to spot mistakes in new messages.

She calls a word `w` a **tell-tale** word if all of these hold:

- `w` has at least 2 letters;
- `w` does **not** appear in `s` as a block of neighbouring letters;
- `w` without its first letter **does** appear in `s`;
- `w` without its last letter **does** appear in `s`.

So the word looks right from both sides, yet the tape never carried it.

**Count the different tell-tale words, and add up their lengths.**

Write the function `tellTaleWords(s)` (in Python and C: `tell_tale_words`) that returns the count and the total length.
