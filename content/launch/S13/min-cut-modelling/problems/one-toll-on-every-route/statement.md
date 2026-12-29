**Find the smallest total cost of toll booths such that every route pays exactly once, or `-1`.** There are `n` junctions and `m` one-way roads. A **route** starts at junction `1`, follows road directions and ends at junction `n`. It may use roads and junctions more than once, and may pass through junction `1` or `n` on the way.

A booth on road `i` costs `c` rupees, at most one per road. A car pays every time it drives over a road with a booth, also the same road again.

No route may be free, and none may pay twice or more. If no choice of booths does this, the answer is `-1`.

Write `cheapestTolls(n, roads)` (in Python and C: `cheapest_tolls`) that returns the smallest cost or `-1`.
