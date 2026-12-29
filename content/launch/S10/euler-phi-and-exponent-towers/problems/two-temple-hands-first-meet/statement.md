Two clock hands jump together. Find the first tick after which they are on the same mark.

- Each clock has `m` marks, `0` to `m - 1`, and each hand starts at mark `1 mod m`.
- At every tick the first hand goes from `x` to `(x · a) mod m`, and the second from `y` to `(y · b) mod m`.

**Find the first tick `t ≥ 1` after which both hands are on the same mark**, or `-1` if that never happens.

Write the function `firstMeet(m, a, b)` (in Python and C: `first_meet`) that returns this tick. It is called once for each pair of clocks.
