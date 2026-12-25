For Onam, Meera lays a strip of `n` flower tiles. Tile `i` has a **shade** `a[i]`. The shade of a part of the strip is the **bitwise XOR** of the shades of its tiles.

She wants to pick a part made of two pieces side by side: a **left piece** with tiles `i` to `j - 1`, and a **right piece** with tiles `j` to `r`, where `1 ≤ i < j ≤ r ≤ n`. So each piece has at least one tile, and the pieces touch.

**Count the choices `(i, j, r)` in which the shade of the right piece is strictly greater than the shade of the left piece.**

Write the function `countCuts(n, a)` (in Python and C: `count_cuts`) that returns the count.
