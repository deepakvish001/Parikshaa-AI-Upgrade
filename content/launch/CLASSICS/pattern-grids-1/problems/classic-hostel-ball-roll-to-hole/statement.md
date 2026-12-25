The hostel floor is washed, and Meena's rubber ball is rolling on it. The floor is a grid of `h` rows and `w` columns. `.` is free floor and `#` is a wall. Everything outside the grid is also a wall.

Meena can push the ball up, down, left or right. After a push it **does not stop** until the next cell ahead is a wall. Only then can she push it again, in any direction.

The ball starts at cell `(sr, sc)`. A drain hole is at cell `(tr, tc)`. The ball falls in only if it **stops** exactly there. Rolling over the hole does nothing.

**Find the fewest cells the ball must roll in total to stop on the hole.** Count every cell it moves into, not the pushes. If it can never stop there, the answer is `-1`.

Write the function `fewestRoll(h, w, grid, sr, sc, tr, tc)` (in Python and C: `fewest_roll`). Rows and columns are numbered from `0`.
