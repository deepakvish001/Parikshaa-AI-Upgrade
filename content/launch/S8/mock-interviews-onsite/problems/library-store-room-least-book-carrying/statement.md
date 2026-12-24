A city library has `n` branches joined by `n − 1` two-way roads, so there is exactly one route between any two branches. One branch will get the shared book store room.

Branch `i` sends `crates[i]` crates to the store room every week. Carrying one crate over a road of length `w` costs `w`. The weekly cost of a choice is the total over all crates of the length of their route.

**Find the branch with the smallest weekly cost, and that cost. If several branches tie, take the smallest number.**

Write the function `bestBranch(crates, parent, length)` (in Python and C: `best_branch`).
