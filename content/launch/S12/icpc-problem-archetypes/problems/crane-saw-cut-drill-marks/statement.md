At a construction yard a flat steel plate lies on a grid. The plate is a **convex polygon** with `n` corners, all at integer points, listed counterclockwise. There is a drill mark at every integer point.

The gas cutter makes exactly **one straight cut from one corner to another corner that is not its neighbour**. This gives two pieces. A mark that lies on the cut is burnt. A mark on the outer edge of the plate is useless. So a piece is worth only the marks **strictly inside** it.

**Over all possible cuts, find the smallest difference between the numbers of marks strictly inside the two pieces.**

Write the function `evenCut(xs, ys)` (in Python and C: `even_cut`), where corner `k` is at `(xs[k], ys[k])`.
