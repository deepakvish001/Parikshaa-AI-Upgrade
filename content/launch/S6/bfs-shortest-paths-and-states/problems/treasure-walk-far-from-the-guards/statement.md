**Find the largest gap a walk of at most `s` steps can have**, from the top-left square to the bottom-right square. If no such walk reaches it, the answer is `-1`.

- The fort has `r` rows and `c` columns. `.` is an open square, `#` a wall, `G` an open square with a guard post.
- You move up, down, left or right, never into a wall.
- The **gap** of a square is `|row difference| + |column difference|` to the nearest guard post. Walls do not block this.
- The gap of a walk is the **smallest** gap among all its squares, including both ends.

Write `bestGap(fort, s)` (in Python and C: `best_gap`) that returns this number.
