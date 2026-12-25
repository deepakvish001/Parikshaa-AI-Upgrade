A garden is a grid of stone markers at all points `(x, y)` with `0 ≤ x ≤ n` and `0 ≤ y ≤ m`. You walk from the gate `(0, 0)` to the temple `(n, m)`. Each step goes to the next marker **east** (`x` grows by 1) or **north** (`y` grows by 1).

A lotus pond covers every marker with `x1 ≤ x ≤ x2` and `y1 ≤ y ≤ y2`. You cannot step on a covered marker.

**Count the walks from the gate to the temple that stay out of the pond,** modulo `1000000007`.

Write the function `countWalks(n, m, x1, y1, x2, y2)` (in Python and C: `count_walks`) that returns this count.
