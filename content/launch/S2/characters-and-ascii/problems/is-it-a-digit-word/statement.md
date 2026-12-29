**For each of `t` words, print `DIGITS` if every character is a digit, `LETTERS` if every character is a letter, and `MIXED` otherwise.**

Letters can be **small or capital**: `Pooja`, `ROHAN` and `kabir` are all `LETTERS`. A word like `4521` is `DIGITS` and `R2D2` is `MIXED`.

Write three functions:

- `isDigitChar(c)` returns true if `c` is one of `0` to `9`;
- `isLetterChar(c)` returns true if `c` is a letter, small or capital;
- `kindOf(w)` returns `"DIGITS"`, `"LETTERS"` or `"MIXED"` for the word `w`, using the two checks.

The surrounding program prints one answer per line.
