A chest has palm leaves, each with some number of fungus **spots**. Process these events:

- `1 x`: **every leaf that has at least `x` spots loses exactly `x` spots.** Leaves with fewer than `x` spots are not touched.
- `2 v`: a new leaf with `v` spots is put into the chest.
- `3 k`: report the total number of spots on the `k` leaves that have the fewest spots.

**Answer every event of kind `3`.** Write the function `restoreLeaves(a, ops)` (in Python and C: `restore_leaves`) that returns the answers in order.
