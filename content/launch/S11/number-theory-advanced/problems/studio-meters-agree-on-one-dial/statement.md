A dial is set to a whole number `x` with `1 ≤ x < p`, where `p` is **prime**. There are `n` meters; meter `i` has its own number `k[i]` and shows the remainder of `x^k[i]` after dividing by `p`. For every meter a reading `v[i]` was written down, but some may be copied wrongly.

**Find the smallest dial setting `x` for which every meter shows its written reading. If no setting does, answer `-1`.**

Write the function `smallestDial(p, meters)` (in Python and C: `smallest_dial`), where each entry of `meters` is a pair `(k, v)`.
