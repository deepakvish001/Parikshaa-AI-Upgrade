Neha runs a small cyber cafe near the Pune railway station. Before a customer sets a new password, her software shows four numbers: how many **capital letters**, how many **small letters**, how many **digits**, and how many **other characters** the text has.

Other characters are everything else: **spaces**, dots, brackets, `_`, `@` and so on. Every character belongs to exactly one of the four groups.

**Print the four counts for one line of text.**

Write two functions:

- `groupOf(c)` returns `0` for a capital letter, `1` for a small letter, `2` for a digit and `3` for any other character;
- `countGroups(s)` returns the four counts for the line `s`, in that order.

The program around them reads the whole line, spaces included, and prints the four counts on one line. A group with no characters prints `0`.
