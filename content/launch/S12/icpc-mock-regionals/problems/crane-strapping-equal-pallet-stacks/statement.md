**For every batch, find how many pallets the tower has after the whole batch is placed.**

- Every pallet has a **level**. The tower is empty at the start and is never cleared between batches.
- When the top two pallets have the same level `x`, they become **one** pallet of level `x + 1`. This repeats as long as the top two levels are equal, and only then is the next pallet taken.
- There are `n` batches. Batch `i` is `c_i` pallets, all of level `e_i`, put on the tower **one at a time**.

Write the function `towerHeights(n, e, c)` (in Python and C: `tower_heights`) that returns these `n` numbers.
