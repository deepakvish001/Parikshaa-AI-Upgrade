A courier office prints a short form of each parcel code. The code `s` has only English letters, capital and small.

Read the code from left to right and cut it into **blocks**. A block starts at the first letter not yet used. It takes the next letters while they are the **same letter, ignoring case** (`a` and `A` are the same), and it stops at **9** letters. The next letter then starts a new block.

A block of length `L` with first character `c` is written like this:
- `L = 1`: just `c`
- `L = 2`: `cc` (the first character twice)
- `L ≥ 3`: the digit `L` and then `c`

**Print the short form of the whole code.** Each block keeps the case of its own first character.

Write the function `shortLabel(s)` (in Python and C: `short_label`) that returns the short form.
