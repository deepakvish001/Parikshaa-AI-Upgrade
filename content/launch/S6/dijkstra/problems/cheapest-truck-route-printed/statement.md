**Find the route from town `1` to town `n` with the least total toll.** There are `m` two-way highways, each with a toll.

- If several routes have the least toll, take those with the fewest highways.
- If there is still more than one, compare them from the end: the town just before `n` should have the smallest number; if equal, the town before that, and so on.

Write `routeSheet(n, roads)` (in Python and C: `route_sheet`), where each road is `(u, v, toll)`. It returns a list: first the total toll, then the towns of the route from `1` to `n`. It returns an empty list if there is no route.
