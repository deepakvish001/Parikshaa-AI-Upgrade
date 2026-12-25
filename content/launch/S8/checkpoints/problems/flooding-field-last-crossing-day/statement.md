The sports ground of a town is a grid of `r` rows and `c` columns. The weather office has worked out that the square in row `i`, column `j` goes under water on day `t[i][j]` and stays under water after that. So on day `d` a square is **flooded** if `t[i][j] ≤ d`.

A groundsman wants to cross from the **left edge** to the **right edge**. He may start on any square of the first column and finish on any square of the last column. Each step goes up, down, left or right. His boots let him stand on at most `w` flooded squares during one crossing, counting the first and the last square.

**Find the last day on which he can still cross.** Days start at 0, and nothing is flooded on day 0. If he can cross on every day, however late, the answer is `-1`.

Write the function `lastDay(t, w)` (in Python and C: `last_day`) that returns it.
