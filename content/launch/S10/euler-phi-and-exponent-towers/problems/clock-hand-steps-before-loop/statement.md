Add up, over all `m` clocks, the marks visited once before the hand enters its loop.

- Clocks are numbered `a = 0, 1, ..., m - 1`. Each has marks `0` to `m - 1`.
- The hand starts at mark `1 mod m`. At every tick a hand at mark `x` of clock `a` jumps to `(x · a) mod m`.
- It moves for ever, so it must start going round a loop. Its **once-only marks** are those it stands on before entering the loop and never sees again.

**Find the total number of once-only marks over all `m` clocks.**

Write the function `leadTotal(m)` (in Python and C: `lead_total`) that returns this total. It is called once for each value of `m` in the input.
