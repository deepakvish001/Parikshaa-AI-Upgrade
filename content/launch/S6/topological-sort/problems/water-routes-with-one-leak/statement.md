Count the water routes from gate `1` to gate `n` that use at most one leaky canal, modulo `1000000007`.

- There are `n` gates and `m` canals. Canal `u v w` carries water from gate `u` to gate `v`, only that way.
- It is **leaky** if `w = 1` and sound if `w = 0`.
- Water never comes back to a gate it has left, so there are no circles.
- A route is a chain of canals from gate `1` to gate `n`.
- Other gates may have no incoming canals, and water simply never comes to them.

**Return the number of routes with at most one leaky canal, modulo `1000000007`.**

Write the function `countRoutes(n, canals)` (in Python and C: `count_routes`).
