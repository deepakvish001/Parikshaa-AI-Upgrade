A parcel company works in a city that is cut in two by a river. On the city map the river is a chain of straight pieces. It starts at point `1`, goes to point `2`, then to point `3`, and so on up to point `k`. It always moves to the east: every point has a larger `x` than the point before it. North is the direction of larger `y`.

There are `n` orders. Each order has a pickup point and a drop point, and both have an `x` between the `x` of the first and the last river point.

A bike cannot cross the water. A point lying exactly on the river is a jetty: a bike from either bank can reach it. So an order **needs a drone** only when one of its two points is strictly north of the river and the other is strictly south of it.

**Count the orders that need a drone.**

Write the function `droneOrders(river, orders)` (in Python and C: `drone_orders`) that returns this count.
