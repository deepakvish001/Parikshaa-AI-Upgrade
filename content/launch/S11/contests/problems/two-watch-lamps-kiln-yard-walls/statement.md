A yard is a **strictly convex** polygon of `n` straight walls (no dents, no two neighbouring walls in one line). Its corners are given counter-clockwise.

For each of `q` nights, two lamps are put at two points. A lamp lights the **outer face** of a wall when it is strictly on the outer side of the straight line through that wall. A lamp exactly on that line does not light it. Walls block light in no other way, so a lamp inside the yard or on its boundary lights no outer face.

**For every night, print how many walls are lit by at least one of the two lamps, and how many are lit by both.**

Write the function `litSides(n, xs, ys, a, b, c, d)` for one night: the corners are `(xs[i], ys[i])`, the lamps are at `(a, b)` and `(c, d)`. It returns the two counts.
