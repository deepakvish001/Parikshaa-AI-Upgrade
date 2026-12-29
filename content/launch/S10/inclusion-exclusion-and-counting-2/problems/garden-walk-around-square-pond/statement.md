Count the walks from `(0, 0)` to `(n, m)` that never enter a blocked rectangle.

The markers are all points `(x, y)` with `0 ≤ x ≤ n` and `0 ≤ y ≤ m`. Each step goes to the next marker **east** (`x` grows by 1) or **north** (`y` grows by 1).

A pond covers every marker with `x1 ≤ x ≤ x2` and `y1 ≤ y ≤ y2`. You cannot step on a covered marker.

**Return the number of walks that stay out of the pond,** modulo `1000000007`.

Write the function `countWalks(n, m, x1, y1, x2, y2)` (in Python and C: `count_walks`).
