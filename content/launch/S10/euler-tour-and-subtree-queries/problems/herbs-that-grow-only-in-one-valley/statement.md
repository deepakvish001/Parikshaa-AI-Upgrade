A hill region has `n` villages. Village `1` is at the top, and every other village `v` has one path up to `parent[v]`, so the villages form a tree. A village `u` is **below** `v` if going up from `u` passes through `v`; `v` itself also counts.

Every village grows one kind of herb. At the start village `v` grows kind `herb[v]`.

A kind is **local to `v`** if at least one village grows it and **every village that grows it is below `v`**.

There are `q` events:

- `1 v c`: village `v` stops growing its herb and grows kind `c` from now on (`c` may be the same kind).
- `2 v`: **how many kinds are local to `v`?**

Write the function `localHerbs(n, parent, herb, events)` (in Python and C: `local_herbs`) that returns one count for every event of type 2.
