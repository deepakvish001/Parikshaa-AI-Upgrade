A hill region has `n` villages. Village `1` is at the top. Every other village `v` has one road up to its **upper village** `parent[v]`, so the villages form a tree. A village `u` is **below** `v` if going up from `u` passes through `v`; `v` itself also counts. The number of roads between them is `steps(v, u)`.

At the start there is no snow. Then `q` events happen one by one:

- `1 v x k`: a snowfall starts at village `v`. **Every village `u` below `v` gets `x + k · steps(v, u)` cm of new snow**, so it is deeper farther down.
- `2 v`: the snow plough office wants the **total depth of snow over all villages below `v`** (with `v`), in cm.

Snow never melts. **Answer every event of type 2.**

Write the function `snowTotals(n, parent, events)` (in Python and C: `snow_totals`) that returns one total for every event of type 2.
