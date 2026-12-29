**For each `i` from `1` to `q`, find the total water height of all `n` wells at the end if only order `i` is skipped.** Well `i` starts at `h[i]` metres. The `q` orders `(k, l, r, b)` run one after another:

- `k = 1`, **fill**: every well from `l` to `r` below `b` metres is filled up to exactly `b`. Others stay.
- `k = 2`, **drain**: every well from `l` to `r` above `b` metres is pumped down to exactly `b`. Others stay.

The `q` cases are independent: each starts with heights `h` again and runs all other orders in the same sequence.

Write `totalsWithoutOne(h, orders)` (in Python and C: `totals_without_one`) that returns the `q` totals.
