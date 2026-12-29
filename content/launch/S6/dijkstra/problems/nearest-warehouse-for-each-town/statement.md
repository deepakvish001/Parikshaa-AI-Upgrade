**For every town, find the warehouse that serves it: the one with the shortest road distance.**

- There are `n` towns and `m` two-way roads, each with a length in km.
- `k` different towns have a warehouse. A warehouse is named by its town number.
- If two warehouses are equally near, the smaller number serves the town.
- A town that no warehouse can reach gets `0`. A warehouse town is served by itself.

Write `servingWarehouse(n, warehouses, roads)` (in Python and C: `serving_warehouse`), where each road is `(u, v, km)`. It returns one number for each town from `1` to `n`.
