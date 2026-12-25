A brick kiln yard near the river port has a boundary made of `n` straight walls. Seen from above, the yard is a **strictly convex** polygon: it has no dents, and no two neighbouring walls are in one straight line. Its corners are given in counter-clockwise order.

For each of `q` nights, the watchman puts two tall lamps at two points. A lamp lights the **outer face** of a wall when the lamp is strictly on the outer side of the straight line through that wall. A lamp exactly on that line does not light the wall. Walls do not block light in any other way. So a lamp inside the yard, or on its boundary, lights no outer face.

**For every night, print how many walls are lit by at least one of the two lamps, and how many are lit by both.**

Write the function `litSides(n, xs, ys, a, b, c, d)` for one night: the corners are `(xs[i], ys[i])`, the lamps are at `(a, b)` and `(c, d)`. It returns the two counts.
