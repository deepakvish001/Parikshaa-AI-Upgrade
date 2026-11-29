Meera wanted to send a message to her class group, but the **Caps Lock** key on her laptop was on. Now every small letter came out as a capital, and every capital she typed with Shift came out small. `Tea at 4!` was sent as `tEA AT 4!`.

She wants to fix it without typing it again. You get the line she typed. **Print the line with the case of every letter flipped.** A small letter becomes a capital, and a capital becomes a small letter. Digits, spaces and punctuation are not letters, so they stay exactly as they are.

The line can have spaces, so read the **whole line**, not just the first word.

Write two small functions:

- `flipLetter(c)` returns `c` with its case flipped if it is a letter, and `c` unchanged if it is not;
- `flipLine(s)` returns a new line in which every character of `s` goes through `flipLetter`.

The program around them reads the line and prints what `flipLine` returns. The line does not start or end with a space, but it can have two or more spaces in a row; keep them all.
