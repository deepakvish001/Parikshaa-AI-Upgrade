Build the repair plan, then for each tanker find the highest road cost on its route and how many roads of the route have it.

The plan: there are `n` villages and `m` damaged roads, numbered 1 to `m` in input order. Take roads from the **cheapest to the costliest**; equal costs go in the order of their numbers. A road is repaired only if its two villages are not yet connected. In the end every village is connected.

Tankers drive **only on repaired roads**, so there is exactly one route between two villages that does not repeat a road.

**For each of `q` tankers going from `a` to `b`, give the highest repair cost on its route and the number of roads of that cost.** If `a = b`, both are `0`.

Write the function `routeWorst(n, roads, queries)` (in Python and C: `route_worst`) that returns one pair for each tanker.
