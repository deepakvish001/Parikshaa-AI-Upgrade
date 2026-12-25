A village ground has pegs at every point `(x, y)` with whole numbers `0 ≤ x ≤ W` and `0 ≤ y ≤ H`. For a festival, one string is tied straight between two different pegs. The string **passes over** every other peg that lies exactly on it, between its two ends.

**Count the pairs of pegs whose string passes over exactly `k` pegs.** The two ends have no order: A to B and B to A is one string. The count can be huge, so return it modulo `1000000007` (its remainder after division by that number).

Write the function `countStrings(W, H, k)` (in Python and C: `count_strings`) that returns this remainder.
