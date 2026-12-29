`n` junctions form a tree. Junction `1` is the headworks. Every other junction `i` has a canal up to `parent[i]` of width `width[i]`.

A **release** from `a` to `b` uses all canals on the only route between them. Queries:

- `1 i w`: the width of the canal between `i` and `parent[i]` becomes `w`.
- `2 a b c d`: **print the smallest width among the canals used by both releases**, the one from `a` to `b` and the one from `c` to `d`. Print `-1` if no canal is used by both.

Write the function `sharedNarrowest(n, parent, width, queries)` (in Python and C: `shared_narrowest`) that returns the answers of the type 2 queries in order.
