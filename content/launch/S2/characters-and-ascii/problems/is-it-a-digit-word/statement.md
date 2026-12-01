In a school library in Lucknow, every student fills a slip to borrow a book. On the slip they should write **either** their roll number (only digits, like `4521`) **or** their name (only letters, like `Pooja`). Some students write something mixed, like `R2D2`, and the librarian Mrs. Saxena has to check those by hand.

You get `t` slips, one word each. **For each slip, print `DIGITS` if every character is a digit, `LETTERS` if every character is a letter, and `MIXED` otherwise.**

Letters can be **small or capital**: `Pooja`, `ROHAN` and `kabir` are all `LETTERS`.

Write three small functions:

- `isDigitChar(c)` returns true if `c` is one of `0` to `9`;
- `isLetterChar(c)` returns true if `c` is a letter, small or capital;
- `kindOf(w)` returns `"DIGITS"`, `"LETTERS"` or `"MIXED"` for the word `w`, using the two checks.

The program around them reads the slips and prints one answer per line.
