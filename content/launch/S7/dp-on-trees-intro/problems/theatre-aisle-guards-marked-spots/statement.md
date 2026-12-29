Place guards on a tree at the smallest total cost so that every marked node is watched.

There are `n` spots joined by `n - 1` aisles, so there is exactly one route between any two spots. One aisle leads from every spot `i` except spot `1` to the spot `parent[i]`.

A guard at spot `i` costs `cost[i]` rupees and watches spot `i` and every spot joined to it by one aisle. `need[i]` is `1` if spot `i` must be watched, and `0` if it does not matter. Guards may stand at any spot.

**Return the smallest total cost that watches every spot with `need` equal to 1.**

Write the function `guardCost(n, parent, cost, need)` (in Python and C: `guard_cost`) that returns this cost.
