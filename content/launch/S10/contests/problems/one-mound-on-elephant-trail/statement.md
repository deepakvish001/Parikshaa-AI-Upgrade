Change at most one height so that the total climb is as small as possible.

- A trail has `n` markers in a row. Marker `i` is at height `h[i]`.
- The walk goes from marker `1` to marker `n` in order.
- Going down or flat is free. Every metre of climb costs one unit of effort.
- Before the walk you may change the height of **at most one** marker (the first and last too) to any whole number from `0` to `10^9`.

**Find the smallest total effort possible after this.**

Write the function `minClimb(n, h)` (in Python and C: `min_climb`) that returns this effort.
