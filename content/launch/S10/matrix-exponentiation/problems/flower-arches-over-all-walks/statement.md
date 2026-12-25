A big garden has `n` fountains joined by `m` one-way paths. A path goes from fountain `u` to fountain `v`. Some paths pass under a **flower arch** (`r = 1`) and the others do not (`r = 0`). Several paths may share their ends, and a path may return to its own fountain.

A walk starts at fountain `s`, takes **exactly `L` paths** one after another and ends at fountain `t`. Each time a walk uses a path with an arch, the walker passes one arch, even if it is the same arch again.

**Take every possible walk and add up the arches passed. Give this total modulo `1000000007`.** Walks are different if their lists of paths differ.

Write the function `totalArches(n, edges, L, s, t)` (in Python and C: `total_arches`) that returns the total.
