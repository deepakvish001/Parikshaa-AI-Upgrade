A conservation room has a chest of palm leaves. Each leaf has some number of fungus **spots**. Three kinds of things happen:

- `1 x`: a restoration pass with strength `x`. **Every leaf that has at least `x` spots loses exactly `x` spots.** Leaves with fewer than `x` spots are not touched.
- `2 v`: a new leaf with `v` spots is put into the chest.
- `3 k`: the curator wants to display the `k` cleanest leaves. Report the total number of spots on the `k` leaves that have the fewest spots.

**Answer every event of kind `3`.** Write the function `restoreLeaves(a, ops)` (in Python and C: `restore_leaves`) that returns the answers in order.
