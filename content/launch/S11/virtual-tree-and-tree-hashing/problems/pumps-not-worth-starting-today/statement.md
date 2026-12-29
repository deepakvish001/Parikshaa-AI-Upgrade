`n` junctions are joined by `n - 1` tracks into a tree, and water moves 1 metre in 1 minute along them. A day's plan lists `k` junctions with a pump; the pump at junction `v` is to be started at minute `t`.

**For every plan, count the pumps that are not needed.** A listed pump is **not needed** if water from **some other listed pump** reaches its junction at minute `t` or earlier: another pump with start `s` at distance `d` has `s + d ≤ t`. Water passes freely through every junction. Plans do not affect each other.

Write the function `countIdle(n, tracks, queries)` (in Python and C: `count_idle`) that returns one count per plan.
