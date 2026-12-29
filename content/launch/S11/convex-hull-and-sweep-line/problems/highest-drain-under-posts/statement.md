A map has `n` posts, post `i` at `(x[i], y[i])`. A straight drain `y = m·x + c` is wanted such that no post lies below it: every post is on the line or above it. `m` and `c` may be any real numbers.

There are `q` separate requests. Each gives a place `X` between the leftmost and the rightmost post.

**For each request, find the greatest height the drain can have at `x = X`.** Every request may use its own line.

Write the function `drainHeights(xs, ys, asks)` (in Python and C: `drain_heights`) that returns the `q` heights in order.
