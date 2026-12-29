Find the last day on which you can cross a flooding grid while standing on at most `w` flooded squares.

The ground is a grid of `r` rows and `c` columns. The square in row `i`, column `j` goes under water on day `t[i][j]` and stays under water. So on day `d` a square is **flooded** if `t[i][j] ≤ d`.

- Cross from the **left edge** to the **right edge**: start on any square of the first column and finish on any square of the last column.
- Each step goes up, down, left or right.
- One crossing may use at most `w` flooded squares, counting the first and the last square.

**Return the last day on which you can still cross.** Days start at 0, and nothing is flooded on day 0. If you can cross on every day, however late, the answer is `-1`.

Write the function `lastDay(t, w)` (in Python and C: `last_day`) that returns it.
