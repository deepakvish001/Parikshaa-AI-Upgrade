The airport parking lot has rows of bays, and every row has `w` bays in columns `1` to `w`. There are as many rows as needed.

The bays are numbered like a snake. Row 1 holds bays `1` to `w` from left to right. Row 2 holds the next `w` numbers from right to left. Row 3 goes from left to right again, and so on.

A pilot walks from bay `x` to bay `y`. One step takes him to the next column in the same row, or to the next row. Cars block the way between rows, so he can change rows **only on the two side paths**: column `0` on the left and column `w + 1` on the right.

You get `q` walks. **For each one, find the smallest number of steps.**

Write the function `walkSteps(w, queries)` (in Python and C: `walk_steps`) that returns one number for each walk.
