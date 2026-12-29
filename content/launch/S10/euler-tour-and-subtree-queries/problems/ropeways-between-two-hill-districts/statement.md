For each pair of districts in a tree, count the ropeways between them.

- `n` villages form a tree with village `1` at the top; every other village `v` has a road up to `parent[v]`.
- A village is **below** `x` if going up from it passes through `x`; `x` itself counts.
- There are also `m` ropeways, each joining two villages. The same two may have several.

A query names `x` and `y` (`x ≠ y`). The district of `x` is every village below `x`, the same for `y`. If one is below the other, **the outer district is every village below the upper one that is not below the lower one**.

**For every pair `x y`, count the ropeways with one end in the district of `x` and the other in that of `y`.**

Write the function `districtRopeways(n, parent, ropeways, queries)` (in Python and C: `district_ropeways`) that returns one count for every query.
