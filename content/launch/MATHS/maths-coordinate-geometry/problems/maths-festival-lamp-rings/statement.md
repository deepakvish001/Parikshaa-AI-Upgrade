**For each of `q` radii `R`, count the lamp discs that are inside the ground and those that are partly on it.**

- There are `n` lamps. Lamp `i` stands at `(x_i, y_i)` and lights a **disc**: every point at distance at most `r_i` from it.
- The ground is the disc of radius `R` around the point `(cx, cy)`.
- A lamp disc is **inside** if every point of it lies on the ground, edge included.
- It is **partly** if it is not inside but shares at least one point with the ground. Touching at one point counts.
- A lamp disc that covers the whole ground is partly.

Write the function `lampRings(n, q, cx, cy, x, y, r, radius)` (in Python and C: `lamp_rings`) that returns both counts for every radius.
