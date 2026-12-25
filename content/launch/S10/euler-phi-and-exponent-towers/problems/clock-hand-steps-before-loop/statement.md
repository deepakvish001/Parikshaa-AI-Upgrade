A clockmaker builds `m` clocks, numbered `a = 0, 1, ..., m - 1`. Each clock has `m` marks, `0` to `m - 1`. Its hand starts at mark `1 mod m`. At every tick a hand at mark `x` of clock `a` jumps to mark `(x · a) mod m`.

A hand moves for ever, so it must start going round a loop. Its **once-only marks** are the marks it stands on before it enters the loop and never sees again.

**Find the total number of once-only marks over all `m` clocks.**

Write the function `leadTotal(m)` (in Python and C: `lead_total`) that returns this total. It is called once for each value of `m` in the input.
