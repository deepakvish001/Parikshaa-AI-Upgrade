**Count the pairs of hubs whose new route would create a bad loop.** If a bad loop exists already, print `-1`.

- There are `n` hubs and `m` two-way routes.
- A **bad loop** is a loop with an odd number of routes: you start at a hub, use an odd number of different routes, visit no other hub twice, and return.
- A new route may join only two hubs that have no direct route yet.

Write `badNewRoutes(n, roads)` (in Python and C: `bad_new_routes`) that returns the count.
