The district has `n` villages and `m` damaged roads, numbered 1 to `m` in input order. It fixes its repair plan like this. It looks at the roads from the **cheapest to the costliest**. Roads of equal cost are taken in the order of their numbers. A road is repaired only if its two villages are not yet connected. In the end every village is connected.

Water tankers drive **only on repaired roads**. So there is exactly one route between two villages that does not repeat a road.

For each of `q` tankers, going from village `a` to village `b`, **find the highest repair cost among the roads of its route, and how many roads of the route have that cost.** If `a = b`, both are `0`.

Write the function `routeWorst(n, roads, queries)` (in Python and C: `route_worst`) that returns one pair for each tanker.
