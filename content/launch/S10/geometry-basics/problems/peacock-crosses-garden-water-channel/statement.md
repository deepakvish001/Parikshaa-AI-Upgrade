A straight water channel runs across a big garden. It goes through the points `A` and `B` and continues without end in both directions. A peacock starts at point `P1` and walks in straight steps to `P2`, then to `P3`, and so on up to `Pn`.

**Count how many times the peacock moves from one side of the channel to the other.**

Only a real change of side counts. If the peacock steps onto the channel and goes back to the side it came from, that is not a change. If it walks along the channel for a while and then leaves on the other side, that is one change. Points on the channel belong to no side, so nothing is counted before the peacock has been on some side.

Write the function `countCrossings(ax, ay, bx, by, x, y)` (in Python and C: `count_crossings`) that returns this count. `x[i]` and `y[i]` are the `i`-th point of the walk.
