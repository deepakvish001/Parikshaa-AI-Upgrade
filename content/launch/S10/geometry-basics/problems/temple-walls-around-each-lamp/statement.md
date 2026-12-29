For each query point, count how many nested convex polygons have it strictly inside.

There are `m` walls. Each wall is a closed convex polygon. Of any two walls, one lies completely inside the other, and they never touch. They are listed in no special order.

There are `q` places.

**For each place, give the number of walls that have it strictly inside. If the place lies on a wall itself, the answer is `-1`.**

Write the function `wallsAround(sizes, x, y, px, py)` (in Python and C: `walls_around`). Wall `i` has `sizes[i]` corners; `x` and `y` hold the corners of wall 1, then of wall 2, and so on. Place `j` is `(px[j], py[j])`. Return the `q` answers.
