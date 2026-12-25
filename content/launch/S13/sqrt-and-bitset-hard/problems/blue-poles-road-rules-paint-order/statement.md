The city has `n` crossings and `m` roads. Every crossing has one signal pole, and each pole must be painted blue or white. Each road joins two different crossings and carries a rule:

- rule `0`: the poles at its two ends must have the **same** colour;
- rule `1`: the poles at its two ends must have **different** colours.

A painting is allowed if every road's rule holds. A number `k` is **possible** if some allowed painting has exactly `k` blue poles. The store already holds blue paint for `h` poles.

**Find how many different numbers `k` are possible, and which possible `k` is closest to `h`.** If two possible numbers are equally close, take the smaller one. If no painting is allowed, the answer is just `-1`.

Two crossings may be joined by more than one road, and their rules may even clash.

Write the function `bluePoles(n, roads, h)` (in Python and C: `blue_poles`) that returns the two numbers, with `0` as the first one when no painting is allowed.
