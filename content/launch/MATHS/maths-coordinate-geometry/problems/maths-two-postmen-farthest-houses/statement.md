There are `n` houses; house `i` is at `(x_i, y_i)` and has postman `p_i`. **Find the largest Manhattan distance between two houses of different postmen.**

- The **Manhattan distance** between `(a, b)` and `(c, d)` is `|a − c| + |b − d|`.
- If all houses have the same postman, the answer is `-1`.
- Two houses may be at the same point.

Write the function `farthestHouses(n, x, y, p)` (in Python and C: `farthest_houses`) that returns this distance.
