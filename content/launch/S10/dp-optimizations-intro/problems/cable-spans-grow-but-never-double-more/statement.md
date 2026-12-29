Find the best route over poles whose gaps grow, but at most double.

- `n` poles stand along a ridge. Pole `i` is `x[i]` metres from the start, strictly increasing, and earns `v[i]` points (maybe negative).
- A route starts at pole `1`, moves forward from pole to pole and may stop at any pole.
- The gap between two poles in a row on the route is a **span**. The first span can be any length. Every later span must be **at least as long as the one before it, and at most twice as long**.

**Find the largest total of points over all routes.** A route with only pole `1` is allowed, and pole `1` is always counted.

Write the function `bestRoute(n, x, v)` (in Python and C: `best_route`).
