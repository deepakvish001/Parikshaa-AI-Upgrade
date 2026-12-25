A river delta has `n` sluice junctions joined by canals in the shape of a tree. Junction `1` is the headworks. Every other junction `i` has one canal up to junction `parent[i]`, and that canal has a width `width[i]`.

A **release** from junction `a` to junction `b` uses all canals on the only route between them. Silt changes widths, and the engineer also plans pairs of releases. Process the queries in order:

- `1 i w`: the width of the canal between `i` and `parent[i]` becomes `w`.
- `2 a b c d`: **print the smallest width among the canals used by both releases**, the one from `a` to `b` and the one from `c` to `d`. Print `-1` if no canal is used by both.

Write the function `sharedNarrowest(n, parent, width, queries)` (in Python and C: `shared_narrowest`) that returns the answers of the type 2 queries in order.
