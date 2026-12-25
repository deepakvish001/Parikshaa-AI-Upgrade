A gardener builds a straight border exactly `c` cm long from two kinds of stones: short ones of length `a` cm and others of length `b` cm. Stones are not cut, and there is an unlimited supply of both.

She places a lamp after every group of `m` stones and wants `r` stones left over after the last lamp. So the **total number of stones** must leave remainder `r` when divided by `m`.

Two borders are different if they use a different number of `a` stones or of `b` stones (the order does not matter).

**Count the pairs `(x, y)` with `x ≥ 0`, `y ≥ 0`, `a·x + b·y = c` and `(x + y) mod m = r`.**

Write the function `borderWays(a, b, c, m, r)` (in Python and C: `border_ways`). There are several independent cases.
