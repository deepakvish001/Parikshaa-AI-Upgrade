**Count the choices `(i, j, r)` with `1 ≤ i < j ≤ r ≤ n` in which the shade of the right piece is strictly greater than the shade of the left piece.**

- There are `n` tiles in a row. Tile `i` has a **shade** `a[i]`.
- The shade of a piece is the **bitwise XOR** of the shades of its tiles.
- The **left piece** has tiles `i` to `j - 1`, and the **right piece** has tiles `j` to `r`. So each piece has at least one tile, and the pieces touch.

Write the function `countCuts(n, a)` (in Python and C: `count_cuts`) that returns the count.
