**Find a small triangle with three different colours on an `n` × `n` board of beads, looking at no more than `3n + 10` beads.** Every bead is red (`R`), green (`G`) or blue (`B`), and hidden. You know the rim:

- First row: only red and green. It starts red and ends green.
- First column: only red and blue.
- Last column: only green and blue.
- Last row: only blue.

A thread from `(r, c)` (row, column) to `(r+1, c+1)` cuts each small square into two triangles:

- Triangle `1`: `(r, c)`, `(r, c+1)`, `(r+1, c+1)`.
- Triangle `2`: `(r, c)`, `(r+1, c)`, `(r+1, c+1)`.

Such a triangle always exists. Any one is right.

Write `findTriangle(n)` (in Python and C: `find_triangle`) returning `r`, `c` and `1` or `2`. Call `ask(r, c)` from the starter:

- `1 ≤ r, c ≤ n`. It returns the bead's colour, `R`, `G` or `B`. Asking a bead twice counts twice.
- After more than `3n + 10` calls the program prints `Too many questions`, stops, and the answer is wrong.

The input holds the board. Your function must not read it.
