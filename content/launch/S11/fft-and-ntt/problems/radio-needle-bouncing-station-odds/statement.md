An old radio has a needle that can stand on the positions `1, 2, ..., m`. It starts at position `s`.

A child turns the knob `k` times. There is a list of `t` jump lengths. For each turn the child picks one entry of the list at random (all entries equally likely), and then picks left or right with equal chance. The needle moves that many positions.

The needle cannot leave the dial. When it reaches an end and still has steps left, it **bounces back** and moves the remaining steps the other way. For example, with `m = 5`, a jump of `3` to the right from position `4` goes to `5` and then back to `3`.

**For every position, find the probability that the needle is there after `k` turns**, modulo `998244353`: a fraction `a/b` is written as `a · b^(−1)`.

Write the function `needleOdds(m, s, k, jumps)` (in Python and C: `needle_odds`) that returns these `m` numbers.
