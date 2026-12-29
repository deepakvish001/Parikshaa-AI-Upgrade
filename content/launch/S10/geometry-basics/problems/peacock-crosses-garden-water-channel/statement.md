Count how many times a walking path changes sides of an endless straight line.

The line is a water channel through the points `A` and `B`, going on without end both ways. A peacock starts at `P1` and walks in straight steps to `P2`, then `P3`, and so on up to `Pn`.

Only a real change of side counts:

- Stepping onto the channel and going back to the side it came from is not a change.
- Walking along the channel for a while and then leaving on the other side is one change.
- Points on the channel belong to no side, so nothing is counted before the peacock has been on some side.

**Return the number of changes.**

Write the function `countCrossings(ax, ay, bx, by, x, y)` (in Python and C: `count_crossings`). `x[i]` and `y[i]` are the `i`-th point of the walk.
