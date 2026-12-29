**Find the smallest total time, riding plus gear changes, to go from junction `1` to junction `n`.** If it cannot be reached, the answer is `-1`.

- There are `n` junctions and `m` two-way streets.
- Street `j` joins `u_j` and `v_j`. It must be ridden in gear `g_j`, and riding it takes `t_j` seconds.
- Changing from gear `a` to gear `b` takes `|a - b|` seconds.
- You may set any gear before starting, for free. After that, every change costs time.
- A junction or a street may be used more than once.

Write the function `fastestRide(n, m, u, v, g, t)` (in Python and C: `fastest_ride`) that returns this time.
