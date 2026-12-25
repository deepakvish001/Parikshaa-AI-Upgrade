A wedding costume has `n` parts, joined by `n − 1` seam lines so that they form a **tree**. A tailor chooses one part to be the **last** one. Then every other part has a single neighbour on the way towards it, called its parent, and the parts that have it as parent are its children.

To finish a part `v`, she must first finish **all of its children**, one at a time: a child is finished completely (with everything under it) before she starts anything for the next child. She may choose the order of the children.

- A finished child stays folded on the table and takes `g[child]` square units, until its parent is stitched.
- Stitching part `v` itself needs `w[v]` square units, **in addition to** its folded children.
- After `v` is stitched, its children are inside it: only `v`'s folded piece, `g[v]`, remains.

The table must be large enough for the busiest moment of the whole work.

**Choose the last part and all the orders so that the table needed is as small as possible.** Print that size and the last part. If several parts give the same size, print the smallest part number.

Write the function `bestLastPart(n, w, g, edges)` (in Python and C: `best_last_part`) that returns the size and the part.
