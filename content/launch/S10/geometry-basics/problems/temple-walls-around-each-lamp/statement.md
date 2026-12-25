An old temple has `m` boundary walls. Each wall is a closed convex polygon. The walls are **nested**: of any two walls, one lies completely inside the other, and they never touch. The walls are listed in no special order.

There are `q` places where a lamp may be kept.

**For each place, say how many walls have it strictly inside. If the place lies on a wall itself, the answer is `-1`.**

Write the function `wallsAround(sizes, x, y, px, py)` (in Python and C: `walls_around`). Wall `i` has `sizes[i]` corners; `x` and `y` hold the corners of wall 1, then of wall 2, and so on. Place `j` is `(px[j], py[j])`. Return the `q` answers.
