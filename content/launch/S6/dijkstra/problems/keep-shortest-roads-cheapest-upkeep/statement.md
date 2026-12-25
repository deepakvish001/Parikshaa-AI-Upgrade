A delivery company has its hub in area `1`. There are `n` areas and `m` two-way roads. Each road has a **length** in km and a monthly **upkeep** cost in rupees. All areas can be reached from the hub.

To save money, the company will maintain only some of the roads and close the rest. The rule is strict: **for every area, the shortest distance from the hub along maintained roads must be the same as it was with all roads open.**

**Find the least total monthly upkeep of a set of roads that obeys the rule.**

Write the function `cheapestUpkeep(n, roads)` (in Python and C: `cheapest_upkeep`), where each road is `(u, v, length, upkeep)`.
