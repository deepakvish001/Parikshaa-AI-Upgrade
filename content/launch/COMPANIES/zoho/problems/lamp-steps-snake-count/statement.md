Make a pyramid of `n` rows; row `i` (from the top, starting at 1) has `i` cards. **Print the picture of the pyramid.**

- Cards are handed out row by row, from the top. The count goes `1, 2, ..., m` and then starts again from `1`. It does **not** restart at a new row.
- Rows 1, 3, 5, ... are filled from left to right.
- Rows 2, 4, 6, ... are filled from **right to left**.
- A row is printed as its cards with one dot `.` between neighbours, and `n - i` dots on the left and on the right. So every line has `2n - 1` characters.

Write the function `lampStairs(n, m)` (in Python and C: `lamp_stairs`) that builds the `n` lines.
