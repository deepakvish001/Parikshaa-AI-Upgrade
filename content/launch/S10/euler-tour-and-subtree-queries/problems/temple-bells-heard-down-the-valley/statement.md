A valley has `n` villages. Village `1` is at the top, at the temple. Every other village `v` hangs below its **upper village** `parent[v]`, joined by a path that is `len[v]` metres long, so the villages form a tree.

Some villages have a bell. The sound of the bell in village `v` travels **only downward**: it is heard in `v` itself and in every village below `v` (reached from `v` by going down) whose path distance from `v` is at most `reach[v]` metres. A village without a bell has `reach[v] = -1`.

**For every village, count how many bells are heard there.**

Write the function `bellsHeard(n, parent, len, reach)` (in Python and C: `bells_heard`) that returns the `n` counts.
