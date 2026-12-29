**Count the wall tiles that, broken alone, give a hall of at least `k` tiles containing that tile.** Each wall tile is tried on the original plan.

- The floor is a grid of `n` rows and `m` columns: `.` is floor and `#` is wall.
- A **hall** is a largest group of floor tiles joined by their sides.
- A broken wall tile becomes floor and joins every hall that touches its sides.

Write `goodWalls(plan, k)` (in Python and C: `good_walls`) that returns the count.
