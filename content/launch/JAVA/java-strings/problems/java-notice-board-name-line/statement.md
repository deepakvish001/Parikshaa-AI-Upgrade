Join `k` messy lines of names into one line for the notice board.

**Write `static String noticeLine(String[] raw)`.**

- Remove the spaces at both ends of every line.
- Drop the lines that have nothing left (empty lines, or lines with only spaces).
- Join the remaining names, in the same order, with ` | ` (space, bar, space) between two names.
- Spaces **inside** a name stay as they are.
- If no name is left, return `(nobody)`.

The program reads the lines, calls your function and prints what it returns.
