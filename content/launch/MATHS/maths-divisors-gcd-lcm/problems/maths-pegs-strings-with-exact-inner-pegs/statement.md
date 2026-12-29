There is a peg at every point `(x, y)` with whole numbers `0 ≤ x ≤ W` and `0 ≤ y ≤ H`. A string is tied straight between two different pegs, and it **passes over** every other peg lying exactly on it between its ends.

**Count the pairs of pegs whose string passes over exactly `k` pegs**, modulo `1000000007` (the remainder after division by that number). The two ends have no order: A to B and B to A is one string.

Write the function `countStrings(W, H, k)` (in Python and C: `count_strings`) that returns this remainder.
