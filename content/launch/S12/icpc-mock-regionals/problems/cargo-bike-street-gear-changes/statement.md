A town has `n` junctions and `m` two-way streets. A courier rides a cargo bicycle from junction `1` to junction `n`. Street `j` joins junctions `u_j` and `v_j`. It must be ridden in gear `g_j`, and riding it takes `t_j` seconds.

The bicycle has many gears. Changing from gear `a` to gear `b` takes `|a - b|` seconds. The courier may set any gear before starting, for free. After that, every change costs time.

**Find the smallest total time, riding plus gear changes, to reach junction `n`.** If it cannot be reached, the answer is `-1`. A junction or a street may be used more than once.

Write the function `fastestRide(n, m, u, v, g, t)` (in Python and C: `fastest_ride`) that returns this time.
