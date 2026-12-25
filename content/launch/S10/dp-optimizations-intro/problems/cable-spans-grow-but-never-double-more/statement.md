There are `n` poles along a mountain ridge. Pole `i` stands `x[i]` metres from the start of the ridge, and the list is strictly increasing. Fixing the cable to pole `i` earns `v[i]` points, which may be negative.

A cable route starts at pole `1` and moves forward, from pole to pole. It may stop at any pole. The gap between two poles in a row on the route is a **span**. The first span can have any length. Every later span must be **at least as long as the span before it, and at most twice as long**.

**Find the largest total of points over all routes.** A route with only pole `1` is allowed, and pole `1` is always counted.

Write the function `bestRoute(n, x, v)` (in Python and C: `best_route`).
