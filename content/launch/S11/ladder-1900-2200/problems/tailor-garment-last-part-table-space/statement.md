A costume has `n` parts joined by `n − 1` seam lines that form a **tree**. **Choose the last part to stitch and all the orders so that the table needed is as small as possible.** Print that size and the last part; if several parts give the same size, print the smallest part number.

With the last part fixed, each other part has one neighbour towards it, its parent; the parts with it as parent are its children.

- To finish part `v`, first finish **all of its children**, one at a time, in any order you choose: a child is finished completely (with everything under it) before anything of the next child is started.
- A finished child stays folded on the table and takes `g[child]` square units until its parent is stitched.
- Stitching `v` needs `w[v]` square units, **in addition to** its folded children.
- After that only `v`'s folded piece, `g[v]`, remains.

The table must hold the busiest moment of the whole work.

Write the function `bestLastPart(n, w, g, edges)` (in Python and C: `best_last_part`) that returns the size and the part.
