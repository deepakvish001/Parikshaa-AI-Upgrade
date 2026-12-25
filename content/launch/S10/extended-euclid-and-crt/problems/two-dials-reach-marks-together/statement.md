A clock maker has two dials that move on the same tick. The first dial has marks `0` to `m - 1`. Its hand starts at mark `s` and jumps `a` marks forward on every tick, going round the dial. The second dial has `n` marks, its hand starts at `t` and jumps `b` marks per tick.

**Find the first tick at which the first hand is on mark `u` and, at the same time, the second hand is on mark `v`.** Tick `0` is the start, before any jump. If that never happens, the answer is `-1`.

Write the function `firstTick(m, a, s, u, n, b, t, v)` (in Python and C: `first_tick`). There are several independent cases.
