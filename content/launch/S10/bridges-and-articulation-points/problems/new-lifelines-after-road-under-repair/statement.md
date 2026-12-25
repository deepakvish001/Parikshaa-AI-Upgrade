There are `n` villages and `m` two-way hill roads. Two villages may be joined by more than one road. The map may be in several pieces.

A road is a **lifeline** if closing that road alone leaves two villages, which had a route before, with no route.

One road will be closed for repair. Some roads that were **not** lifelines before may be lifelines while it is closed.

**For every road `i`, find how many other roads newly become lifelines when road `i` alone is closed.** Each road is asked about on its own, on the full map.

Write the function `newLifelines(n, roads)` (in Python and C: `new_lifelines`) that returns `m` counts, in the order of the roads.
