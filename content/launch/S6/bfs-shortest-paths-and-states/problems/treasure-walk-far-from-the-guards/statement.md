A fort is a grid of `r` rows and `c` columns. `.` is an open square, `#` is a wall and `G` is an open square with a guard post. You carry a treasure from the top-left square to the bottom-right square, moving up, down, left or right, never into a wall.

The guards can hear through walls. The **gap** of a square is `|row difference| + |column difference|` to the nearest guard post. The gap of a walk is the **smallest** gap among all its squares, including both ends.

The torch lasts for only `s` steps. **Find the largest gap a walk of at most `s` steps can have.** If no walk of at most `s` steps reaches the bottom-right square, the answer is `-1`.

Write the function `bestGap(fort, s)` (in Python and C: `best_gap`) that returns this number.
