A city has `n` junctions and `m` one-way roads. Junction `1` is the highway exit and junction `n` is the old market. The mayor wants every car that comes from the highway to pay toll exactly once on its way to the market.

A **route** starts at junction `1`, follows the roads in their direction and ends at junction `n`. A route may use a road or a junction more than once, and it may also pass through junction `1` or `n` on the way.

On any road the city may build a toll booth; on road `i` that costs `c` rupees. A road has at most one booth. A car pays each time it drives over a road with a booth, also when it comes over the same road again.

**Find the smallest total cost of booths such that every route pays exactly once: no route is free, and no route pays twice or more.** If no choice of booths does this, the answer is `-1`.

Write the function `cheapestTolls(n, roads)` (in Python and C: `cheapest_tolls`) that returns the smallest cost or `-1`.
