**For every gap `i` from `1` to `n - 1`, find the least total payment when `k` stretches must include a cut at gap `i`.** `n` trees stand in a row, tree `i` with `a[i]` kg of apples.

The row is cut into exactly `k` stretches of one or more neighbouring trees, one per gang, every tree in exactly one. A gang picking `x` kg asks `x · x` rupees.

A cart track crosses at gap `i` (between trees `i` and `i + 1`), so one stretch ends at tree `i` and the next begins at `i + 1`. Each gap is a separate question.

Write `trackCosts(n, k, a)` (in Python and C: `track_costs`) that gives the `n - 1` answers in order.
