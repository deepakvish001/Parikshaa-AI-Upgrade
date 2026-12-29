**Over all possible cuts, find the smallest difference between the numbers of marks strictly inside the two pieces.**

- A steel plate is a **convex polygon** with `n` corners, all at integer points, listed counterclockwise.
- There is a drill mark at every integer point.
- You make exactly **one straight cut from one corner to another corner that is not its neighbour**, giving two pieces.
- A mark on the cut is burnt, and a mark on the outer edge is useless. So a piece counts only the marks **strictly inside** it.

Write the function `evenCut(xs, ys)` (in Python and C: `even_cut`), where corner `k` is at `(xs[k], ys[k])`.
