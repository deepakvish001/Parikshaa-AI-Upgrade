Count the herb kinds that grow only below a given village.

- `n` villages form a tree with village `1` at the top; every other village `v` has one path up to `parent[v]`.
- `u` is **below** `v` if going up from `u` passes through `v`; `v` itself also counts.
- At the start village `v` grows kind `herb[v]`.
- A kind is **local to `v`** if at least one village grows it and **every village that grows it is below `v`**.

There are `q` events:

- `1 v c`: village `v` grows kind `c` from now on (maybe the same kind).
- `2 v`: **how many kinds are local to `v`?**

Write the function `localHerbs(n, parent, herb, events)` (in Python and C: `local_herbs`) that returns one count for every event of type 2.
