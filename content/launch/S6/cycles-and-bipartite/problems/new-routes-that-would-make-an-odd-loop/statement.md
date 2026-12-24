A courier company has `n` hubs and `m` two-way routes. A **bad loop** is a loop with an odd number of routes: you start at a hub, use an odd number of different routes, visit no other hub twice, and return.

The company wants to open one new route between two hubs that have no direct route yet.

**Count the pairs of hubs whose new route would create a bad loop.** If a bad loop exists already, print `-1`.

Write the function `badNewRoutes(n, roads)` (in Python and C: `bad_new_routes`) that returns the count.
