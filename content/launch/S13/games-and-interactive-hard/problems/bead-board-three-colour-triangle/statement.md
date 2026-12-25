A toy maker has a square board with `n` rows and `n` columns of beads. Every bead is red (`R`), green (`G`) or blue (`B`). A cloth covers the board. You know only this about the rim:

- The first row has only red and green beads. Its first bead is red and its last bead is green.
- The first column has only red and blue beads.
- The last column has only green and blue beads.
- The last row has only blue beads.

Threads join neighbouring beads. Take four beads that form a small square, with top left bead `(r, c)`: row `r`, column `c`. A thread from `(r, c)` to `(r+1, c+1)` cuts this square into two small triangles:

- Triangle `1` has the beads `(r, c)`, `(r, c+1)` and `(r+1, c+1)`.
- Triangle `2` has the beads `(r, c)`, `(r+1, c)` and `(r+1, c+1)`.

**Find a small triangle whose three beads have three different colours. You may look at no more than `3n + 10` beads.** Such a triangle always exists. If there are several, any of them is right.

Write the function `findTriangle(n)` (in Python and C: `find_triangle`) that returns `r`, `c` and the triangle `1` or `2`. Inside it call `ask(r, c)`, which is in the starter:

- `1 ≤ r, c ≤ n`. It lifts the cloth over one bead and returns its colour, the character `R`, `G` or `B`. A bead that you ask for twice counts twice.
- If you call it more than `3n + 10` times, the program prints `Too many questions` and stops, and the answer is wrong.

The input holds the board. Your function must not read it.
