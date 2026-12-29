**Print how many capital letters, small letters, digits and other characters a line has.**

Other characters are everything else: **spaces**, dots, brackets, `_`, `@` and so on. Every character is in exactly one group.

Write two functions:

- `groupOf(c)` returns `0` for a capital letter, `1` for a small letter, `2` for a digit and `3` for anything else;
- `countGroups(s)` returns the four counts for line `s`, in that order.

The surrounding program reads the whole line, spaces included, and prints the four counts on one line. An empty group prints `0`.
