A dock crane builds one tower of pallets. Every pallet has a **level**. When the top two pallets of the tower have the same level `x`, the crane straps them into **one** pallet of level `x + 1`. It keeps doing this as long as the top two levels are equal, and only then takes the next pallet.

The pallets arrive in `n` batches. Batch `i` is `c_i` pallets, all of level `e_i`. The crane puts them on the tower **one at a time**. The tower is empty at the start and is never cleared between batches.

**For every batch, find how many pallets the tower has after the whole batch is placed.**

Write the function `towerHeights(n, e, c)` (in Python and C: `tower_heights`) that returns these `n` numbers.
