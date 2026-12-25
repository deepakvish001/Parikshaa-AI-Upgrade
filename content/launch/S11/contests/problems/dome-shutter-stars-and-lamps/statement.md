The map of the sky over an observatory is a flat plane, and the telescope stands at the point `(0, 0)`. There are `n` sources of light on the map. Source `i` is at `(x_i, y_i)` and has a value `w_i`: a wanted star has a positive value, and a disturbing lamp has a negative one.

The dome has a shutter. The astronomer picks a straight line through the telescope and one of its two sides. The telescope then sees every source **strictly on that side**. A source exactly on the line is not seen. The line may be at any angle, not only through sources.

**Find the largest possible total value of the sources seen.** The line must be chosen, so the telescope cannot simply stay shut.

Write the function `bestView(points)` (in Python and C: `best_view`), where each point is `(x, y, w)`.
