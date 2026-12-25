A hill region has `n` villages. Village `1` is at the top, and every other village `v` has one road up to `parent[v]`, so the roads form a tree. A village is **below** `x` if going up from it passes through `x`; `x` itself also counts.

There are also `m` ropeways, each joining two villages. The same two villages may have several ropeways.

The council compares two districts, named by villages `x` and `y` (`x ≠ y`). Normally the district of `x` is every village below `x`, and the same for `y`. If one of the two villages is below the other, the inner district governs itself: **the outer district is then every village below the upper one that is not below the lower one**.

**For every pair `x y`, count the ropeways that have one end in the district of `x` and the other end in the district of `y`.**

Write the function `districtRopeways(n, parent, ropeways, queries)` (in Python and C: `district_ropeways`) that returns one count for every query.
