The refund desk of a delivery app starts its night shift with `s` pending tickets. Then **events** happen one at a time. Each event is one of two kinds:

- a **batch**: exactly `k` new tickets arrive;
- a **close**: the desk closes exactly one ticket.

The shift ends **the first moment no ticket is pending**. The log of a shift is its sequence of events.

**Count the different logs in which the shift ends exactly after the `n`-th event.** Two logs are different if some position holds a batch in one and a close in the other. The count can be huge, so give it modulo `M`. Note that `M` need not be a prime.

You get several cases that share the same `M`. Write the function `countLogs(cases, M)` (in Python and C: `count_logs`) that returns one answer per case `(n, s, k)`.
