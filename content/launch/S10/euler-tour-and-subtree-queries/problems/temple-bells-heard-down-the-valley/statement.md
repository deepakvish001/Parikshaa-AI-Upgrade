For every village, count the bells heard there.

- `n` villages form a tree with village `1` at the top. Every other village `v` hangs below `parent[v]` by a path `len[v]` metres long.
- The sound of the bell in village `v` travels **only downward**: it is heard in `v` and in every village below `v` whose path distance from `v` is at most `reach[v]` metres.
- A village without a bell has `reach[v] = -1`.

**For every village, count how many bells are heard there.**

Write the function `bellsHeard(n, parent, len, reach)` (in Python and C: `bells_heard`) that returns the `n` counts.
