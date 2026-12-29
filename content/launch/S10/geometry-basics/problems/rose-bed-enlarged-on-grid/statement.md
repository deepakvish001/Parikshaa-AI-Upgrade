Find the smallest scale `k` at which a polygon has at least `m` grid points strictly inside.

The polygon is a rose bed: a simple polygon with `n` corners, all on grid points. To make it `k` times as large, every corner `(x, y)` moves to `(k·x, k·y)`, where `k` is a positive integer.

One rose goes on each grid point **strictly inside** the enlarged bed. Points on its border get no rose.

**Return the smallest `k` for which there is room for at least `m` roses.**

Write the function `smallestScale(m, x, y)` (in Python and C: `smallest_scale`).
