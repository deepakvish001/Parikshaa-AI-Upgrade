Keep track of snow on a tree where each snowfall gets deeper farther down.

- `n` villages form a tree with village `1` at the top; every other village `v` has a road up to `parent[v]`.
- `u` is **below** `v` if going up from `u` passes through `v`; `v` counts too. `steps(v, u)` is the number of roads between them.
- At the start there is no snow, and snow never melts.

There are `q` events:

- `1 v x k`: **every village `u` below `v` gets `x + k · steps(v, u)` cm of new snow.**
- `2 v`: report the **total depth of snow over all villages below `v`** (with `v`), in cm.

**Answer every event of type 2.**

Write the function `snowTotals(n, parent, events)` (in Python and C: `snow_totals`) that returns one total for every event of type 2.
