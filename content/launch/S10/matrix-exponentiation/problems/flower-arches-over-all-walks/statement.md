Add up the flower arches passed over all walks of exactly `L` paths from `s` to `t`.

There are `n` fountains joined by `m` one-way paths from `u` to `v`. Some paths pass under a **flower arch** (`r = 1`) and the others do not (`r = 0`). Several paths may share their ends, and a path may return to its own fountain.

A walk starts at `s`, takes **exactly `L` paths** and ends at `t`. Each use of a path with an arch counts one arch, even if it is the same arch again.

**Return the total over every possible walk, modulo `1000000007`.** Walks are different if their lists of paths differ.

Write the function `totalArches(n, edges, L, s, t)` (in Python and C: `total_arches`).
