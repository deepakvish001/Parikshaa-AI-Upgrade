Let us draw the query from rows 2 to 3 and columns 2 to 4 on the estate. Each cell gets a letter for its part:

| part | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | C | B | B | B | . |
| r2 | A | Q | Q | Q | . |
| r3 | A | Q | Q | Q | . |
| r4 | . | . | . | . | . |

**Q** is the rectangle we want. **B** is the strip above it, **A** the strip to its left, and **C** the corner above and to the left. Now read the 4 cells of the formula as shapes:

- `P[3][4]` is everything from `(1, 1)` to `(3, 4)`: Q + A + B + C = 53.
- `P[1][4]` is the top strip: B + C = 14.
- `P[3][1]` is the left strip: A + C = 13.
- `P[1][1]` is the corner alone: C = 4.

Take away both strips. Q is left, but C was taken away **twice**, once in each strip. So add C back once:

53 - 14 - 13 + 4 = 30

Count it directly: 5 + 2 + 8 + 9 + 4 + 2 = 30. It matches. This idea is called **inclusion-exclusion**: add the big shape, remove what you do not want, then fix what you removed twice.

The build formula is the same picture. `P[i-1][j]` (above) and `P[i][j-1]` (left) both contain `P[i-1][j-1]`. Adding both counts that corner twice, so the formula takes it away once.

**The missing corner.** The most common bug is to forget `+ P[r1-1][c1-1]`. Then C is removed twice and never put back: 53 - 14 - 13 = 26, short by exactly C = 4. The bug hides when `r1 = 1` or `c1 = 1`, because the corner is then row 0 or column 0 and holds 0. So always test a rectangle away from the top and left edges.

**Worked example 1** builds `P` and answers 4 rectangles with the right and the wrong formula. For the whole estate both give 81, because its corner is 0. For the block `(3, 3)` the bug gives a negative weight.
