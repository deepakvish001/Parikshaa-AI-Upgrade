Harpreet wants to fence one side of her plot, which is exactly `n` cm long. A shop sells three kinds of panels, of lengths `a`, `b` and `c` cm. It has only `X` panels of length `a`, `Y` of length `b` and `Z` of length `c`. Panels cannot be cut and must cover the side exactly.

**Count the ways to choose how many panels of each kind to buy**, that is, the triples `(x, y, z)` with `a·x + b·y + c·z = n`, `0 ≤ x ≤ X`, `0 ≤ y ≤ Y` and `0 ≤ z ≤ Z`.

Note that `X` and `Y` can be huge, while the stock `Z` of the third kind is small. Two kinds may have the same length; they are still different kinds.

Write the function `fenceWays(n, a, b, c, X, Y, Z)` (in Python and C: `fence_ways`). There are several independent cases.
