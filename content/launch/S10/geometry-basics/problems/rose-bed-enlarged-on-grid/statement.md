A gardener has drawn a rose bed on grid paper. It is a simple polygon with `n` corners, all on grid points. He will mark it on the ground `k` times as large: every corner `(x, y)` moves to `(k·x, k·y)`, where `k` is a positive integer.

One rose is planted on each grid point that lies **strictly inside** the enlarged bed. Points on its border get no rose.

**Find the smallest `k` for which the bed has room for at least `m` roses.**

Write the function `smallestScale(m, x, y)` (in Python and C: `smallest_scale`) that returns `k`.
