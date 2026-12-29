Count the walks from `(0, 0)` to `(n, m)` that pass through exactly `t` flower pots.

Each step goes either **east** (`x` grows by 1) or **north** (`y` grows by 1). `k` crossings of the grid have a flower pot. A pot counts when the walk passes through its crossing, including the start and the end.

**Return the number of such walks,** modulo `1000000007`.

Write the function `countRoutes(n, m, t, pots)` (in Python and C: `count_routes`).
