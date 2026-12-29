**Print a line with the case of every letter flipped.** Small becomes capital and capital becomes small: `tEA AT 4!` becomes `Tea at 4!`.

Digits, spaces and punctuation are not letters and stay as they are. The line can have spaces, so read the **whole line**.

Write two functions:

- `flipLetter(c)` returns `c` with its case flipped if it is a letter, and `c` unchanged if not;
- `flipLine(s)` returns a new line in which every character of `s` goes through `flipLetter`.

The surrounding program prints what `flipLine` returns. The line does not start or end with a space, but it can have two or more spaces in a row; keep them all.
