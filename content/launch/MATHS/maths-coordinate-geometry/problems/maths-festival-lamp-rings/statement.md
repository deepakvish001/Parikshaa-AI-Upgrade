A festival has `n` big lamps. Lamp `i` stands at `(x_i, y_i)` and lights a **disc**: every point at distance at most `r_i` from it. The mandap stands at `(cx, cy)`. For a ceremony, the ground is the disc of radius `R` around the mandap.

For a given ground, a lamp disc is **inside** if every point of it lies on the ground, edge included. It is **partly** if it is not inside but shares at least one point with the ground. Touching at one point counts. A lamp disc that covers the whole ground is partly.

**For each of `q` radii `R`, count the inside lamp discs and the partly lamp discs.**

Write the function `lampRings(n, q, cx, cy, x, y, r, radius)` (in Python and C: `lamp_rings`) that returns both counts for every radius.
