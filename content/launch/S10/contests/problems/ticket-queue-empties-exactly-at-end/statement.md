Count the event sequences in which a ticket queue first becomes empty exactly after the `n`-th event.

A shift starts with `s` pending tickets. Each event is one of:

- a **batch**: exactly `k` new tickets arrive;
- a **close**: exactly one ticket is closed.

The shift ends **the first moment no ticket is pending**.

**Count the different logs in which it ends exactly after the `n`-th event**, modulo `M`. `M` need not be a prime. Logs differ if some position holds a batch in one and a close in the other.

You get several cases with the same `M`. Write the function `countLogs(cases, M)` (in Python and C: `count_logs`) that returns one answer per case `(n, s, k)`.
