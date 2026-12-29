A needle stands on positions `1, 2, ..., m` and starts at `s`. A knob is turned `k` times. There is a list of `t` jump lengths. For each turn one entry of the list is picked at random (all equally likely), and then left or right with equal chance. The needle moves that many positions.

It cannot leave the dial: at an end with steps left, it **bounces back** and moves the rest the other way. With `m = 5`, a jump of `3` to the right from position `4` goes to `5` and then back to `3`.

**For every position, find the probability that the needle is there after `k` turns**, modulo `998244353`: `a/b` is written as `a · b^(−1)`.

Write the function `needleOdds(m, s, k, jumps)` (in Python and C: `needle_odds`) that returns these `m` numbers.
