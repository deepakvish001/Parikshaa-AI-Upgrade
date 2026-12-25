A radio studio has one secret dial, set to a whole number `x` with `1 ≤ x < p`, where `p` is **prime**. The studio has `n` meters. Meter `i` has its own number `k[i]` and shows the remainder of `x^k[i]` after dividing by `p`.

Last night someone wrote down the reading `v[i]` of every meter, but not the dial. Some readings may be copied wrongly.

**Find the smallest dial setting `x` for which every meter shows its written reading. If no setting does, answer `-1`.**

Write the function `smallestDial(p, meters)` (in Python and C: `smallest_dial`), where each entry of `meters` is a pair `(k, v)`.
