Count the orders whose two points are on opposite sides of a river.

- The river is a chain of straight pieces from point `1` to point `2`, then `3`, and so on up to point `k`. It always moves east: every point has a larger `x` than the one before. North is larger `y`.
- There are `n` orders, each with a pickup point and a drop point. Both have an `x` between the `x` of the first and the last river point.
- A point lying exactly on the river can be reached from either bank.
- So an order **needs a drone** only when one point is strictly north of the river and the other strictly south.

**Count the orders that need a drone.**

Write the function `droneOrders(river, orders)` (in Python and C: `drone_orders`) that returns this count.
