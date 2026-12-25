A transport firm has warehouses in `k` different towns. There are `n` towns and `m` two-way roads, and each road has a length in km. Each town will be served by the warehouse with the **shortest road distance** to it.

**For every town, find the warehouse that serves it.** A warehouse is named by its town number. If two warehouses are equally near, the smaller number serves the town. A town that no warehouse can reach gets `0`. A warehouse town is served by itself.

Write the function `servingWarehouse(n, warehouses, roads)` (in Python and C: `serving_warehouse`), where each road is `(u, v, km)`. It returns one number for each town from `1` to `n`.
