A village has `n` field junctions joined by `n - 1` farm tracks, so there is exactly one route between any two junctions. A water channel runs beside every track, and water moves 1 metre in 1 minute.

A day's plan lists `k` junctions with a pump. The pump at junction `v` is to be started at minute `t`. A listed pump is **not needed** if water from **some other listed pump** reaches its junction at minute `t` or earlier. That is, another listed pump with start `s` at distance `d` has `s + d ≤ t`. Water passes freely through every junction.

**For every plan, count the pumps that are not needed.** Plans do not affect each other.

Write the function `countIdle(n, tracks, queries)` (in Python and C: `count_idle`) that returns one count per plan.
