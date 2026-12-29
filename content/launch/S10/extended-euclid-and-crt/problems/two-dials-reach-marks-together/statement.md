Find the first tick at which two clock hands are both on their target marks.

- The first dial has marks `0` to `m - 1`. Its hand starts at `s` and jumps `a` marks forward per tick.
- The second dial has `n` marks. Its hand starts at `t` and jumps `b` marks per tick.

**Find the first tick at which the first hand is on `u` and at the same time the second is on `v`.** Tick `0` is the start, before any jump. If it never happens, the answer is `-1`.

Write the function `firstTick(m, a, s, u, n, b, t, v)` (in Python and C: `first_tick`). There are several independent cases.
