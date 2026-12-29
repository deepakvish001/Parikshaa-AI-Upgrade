Count the ways to cover a side of exactly `n` cm with three kinds of panels.

- Panel lengths are `a`, `b` and `c` cm.
- There are only `X` panels of length `a`, `Y` of length `b` and `Z` of length `c`.
- Panels are not cut and must cover the side exactly.

**Count the triples `(x, y, z)` with `a·x + b·y + c·z = n`, `0 ≤ x ≤ X`, `0 ≤ y ≤ Y` and `0 ≤ z ≤ Z`.**

`X` and `Y` can be huge, while `Z` is small. Two kinds may have the same length; they are still different kinds.

Write the function `fenceWays(n, a, b, c, X, Y, Z)` (in Python and C: `fence_ways`). There are several independent cases.
