**Find the least total monthly upkeep of a set of roads that keeps every shortest distance from the hub.**

- There are `n` areas and `m` two-way roads. The hub is area `1`, and every area can be reached from it.
- Each road has a **length** in km and a monthly **upkeep** in rupees.
- Only some roads are maintained and the rest are closed.
- **For every area, the shortest distance from the hub along maintained roads must be the same as with all roads open.**

Write `cheapestUpkeep(n, roads)` (in Python and C: `cheapest_upkeep`), where each road is `(u, v, length, upkeep)`.
