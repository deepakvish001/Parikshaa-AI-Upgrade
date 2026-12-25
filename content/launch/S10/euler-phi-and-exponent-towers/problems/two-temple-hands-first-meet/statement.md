Two clocks stand side by side. Each has `m` marks, `0` to `m - 1`, and each hand starts at mark `1 mod m`.

At every tick both hands jump together. The first hand goes from mark `x` to `(x · a) mod m`. The second goes from mark `y` to `(y · b) mod m`.

**Find the first tick `t ≥ 1` after which both hands are on the same mark.** If this never happens, the answer is `-1`.

Write the function `firstMeet(m, a, b)` (in Python and C: `first_meet`) that returns this tick. It is called once for each pair of clocks.
