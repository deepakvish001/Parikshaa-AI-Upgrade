**For every order of type `3`, find the largest whole number dividing `c_i + d` for every signal `i` from `l` to `r`.** `n` signals stand in a row; signal `i` has a cycle of `c_i` seconds.

The first cycles repeat with length `k`: only `c_1` to `c_k` are given, and `c_i = c_{i-k}` for `i > k`; the surrounding code builds the list.

There are `q` orders:

- `1 l r x`: every cycle longer than `x` in `l` to `r` is cut to `x`.
- `2 p c`: signal `p` gets the cycle `c`.
- `3 l r d`: the question. Adding `d` is only imagined: no cycle changes.

The number you find is the largest **tick** that would run the group from one clock.

Write `commonTicks(n, cycle, orders)` (in Python and C: `common_ticks`) that returns the answers in order.
