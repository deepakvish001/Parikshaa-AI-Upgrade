There are `n` post offices and `m` two-way roads between them. A post van drives from office `1` to office `n`. It always takes a **shortest route**: a route with the fewest roads.

There may be many shortest routes. An office is **possible** if at least one of them passes through it. An office is **certain** if all of them pass through it. Offices `1` and `n` count too.

**Find the number of roads on a shortest route, the number of possible offices and the number of certain offices.** If office `n` cannot be reached, the answer is `-1 0 0`.

Write the function `routeOffices(n, roads)` (in Python and C: `route_offices`).
