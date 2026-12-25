A museum floor is a grid of `n` rows and `m` columns: `.` is floor and `#` is wall. A **hall** is a largest group of floor tiles joined by their sides.

For a new exhibition the museum will break **exactly one** wall tile. That tile becomes floor and joins every hall that touches its sides. The museum needs a hall of at least `k` tiles.

**Count the wall tiles that would do this: after breaking that tile alone, the hall that contains it has at least `k` tiles.** Each wall tile is tried on the original plan.

Write the function `goodWalls(plan, k)` (in Python and C: `good_walls`) that returns the count.
