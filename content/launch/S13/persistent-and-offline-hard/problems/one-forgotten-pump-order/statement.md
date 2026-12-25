There are `n` deep wells in a row, numbered `1` to `n`. The water in well `i` stands `h[i]` metres high. The pump team has a list of `q` orders and carries them out one after another. An order is `(k, l, r, b)`:

- `k = 1`, **fill**: every well from `l` to `r` with less than `b` metres is filled up to exactly `b` metres. The others stay as they are.
- `k = 2`, **drain**: every well from `l` to `r` with more than `b` metres is pumped down to exactly `b` metres. The others stay as they are.

The team is often in a hurry and forgets one order. The wells then go through all the other orders, in the same sequence.

**For each `i` from `1` to `q`, find the total height of the water in all `n` wells at the end if only order `i` is forgotten.** The `q` cases do not affect each other: each starts with the heights `h` again.

Write the function `totalsWithoutOne(h, orders)` (in Python and C: `totals_without_one`) that returns the `q` totals.
