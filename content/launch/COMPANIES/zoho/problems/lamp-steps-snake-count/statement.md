For Diwali, Meera arranges lamps on the floor as a pyramid of `n` rows. Row `i` (from the top, starting at 1) has `i` lamps. Each lamp gets a number card.

The cards are handed out row by row, from the top. The count goes `1, 2, ..., m` and then starts again from `1`. It does **not** restart at a new row.

Meera walks like a snake. In rows 1, 3, 5, ... she places cards from left to right. In rows 2, 4, 6, ... she places them from **right to left**.

The picture of a row is made like this: the cards of the row, with one dot `.` between neighbours, and `n - i` dots on the left and on the right. So every line has `2n - 1` characters.

**Print the picture of the pyramid.**

Write the function `lampStairs(n, m)` (in Python and C: `lamp_stairs`) that builds the `n` lines.
