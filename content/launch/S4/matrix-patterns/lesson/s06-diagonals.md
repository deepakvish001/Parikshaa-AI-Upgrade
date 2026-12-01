Number the rows `i` and the columns `j`. Then:

- On a `\` diagonal (down and to the right), `i - j` stays the same.
- On a `/` diagonal (down and to the left), `i + j` stays the same.

An n × m grid has n + m - 1 diagonals of each kind. `i + j` runs from 0 to n + m - 2. `i - j` runs from -(m - 1) to n - 1, so add m - 1 to use it as an index.

This gives 3 quick tools:

1. **Sums per diagonal:** one pass, with `sum[i + j] += a[i][j]` or `sum[i - j + m - 1] += a[i][j]`.
2. **Same diagonal?** Cells `(r1, c1)` and `(r2, c2)` share one when `r1 + c1 == r2 + c2` or `r1 - c1 == r2 - c2`. A chess bishop moves along these lines.
3. **Zig-zag order:** walk the `/` diagonals for d = 0, 1, 2 and so on. For each d, the rows go from `max(0, d - (m - 1))` to `min(d, n - 1)`, and `j = d - i`. Go up on even d and down on odd d.

A chess club in Nagpur draws a 3 × 4 practice board, with squares numbered 1 to 12 row by row. The program below prints the zig-zag order `1 2 5 9 6 3 4 7 10 11 8 12`. Then it prints the sums of all 6 diagonals of each kind. The main diagonal, `i - j = 0`, holds 1, 6 and 11: sum 18. Last, it checks 2 pairs of bishops.

> **Note:** The row bounds `max(0, ...)` and `min(..., n - 1)` keep `j = d - i` inside the grid. Without them, a grid that is not square reads past its edge.
