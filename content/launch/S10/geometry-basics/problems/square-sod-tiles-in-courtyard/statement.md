A clock garden is a convex polygon with `n` corners on grid points. The gardener buys ready-made grass squares of size 1 × 1.

A square may be laid only along the grid lines: its corners are `(a, b)`, `(a+1, b)`, `(a, b+1)` and `(a+1, b+1)` for integers `a` and `b`. It is never cut or turned, and it must lie **completely inside the garden**. Touching the border is allowed.

**Count the squares that can be laid.**

Write the function `countSquares(x, y)` (in Python and C: `count_squares`) that returns the count.
