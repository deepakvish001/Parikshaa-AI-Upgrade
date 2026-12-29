There are `n` light sources on a flat map and a telescope at `(0, 0)`. Source `i` is at `(x_i, y_i)` with value `w_i` (positive for a wanted star, negative for a disturbing lamp).

Pick a straight line through the telescope and one of its two sides. The telescope sees every source **strictly on that side**; a source exactly on the line is not seen. The line may be at any angle, not only through sources. A line must be chosen: the telescope cannot stay shut.

**Find the largest possible total value of the sources seen.**

Write the function `bestView(points)` (in Python and C: `best_view`), where each point is `(x, y, w)`.
