A survey map shows `n` boundary posts, post `i` at the point `(x[i], y[i])`. The village wants a straight drain on this map, a line `y = m·x + c`. No post may lie below the drain: every post must be on the line or above it. The slope `m` and the value `c` may be any real numbers.

There are `q` separate requests. Each gives a place `X`, somewhere between the leftmost and the rightmost post.

**For each request, find the greatest height the drain can have at `x = X`.** Every request may use its own drain line.

Write the function `drainHeights(xs, ys, asks)` (in Python and C: `drain_heights`) that returns the `q` heights in order.
