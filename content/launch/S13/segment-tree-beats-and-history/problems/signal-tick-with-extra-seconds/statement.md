A long road in Bhopal has `n` traffic signals. Signal `i` repeats every `c_i` seconds. This is its **cycle**.

The first cycles follow a **pattern** of length `k`: the input gives only `c_1` to `c_k`, and for `i > k`, `c_i = c_{i-k}`. The code around your function already builds the full list.

The control room can run a group of signals from one clock if the clock's **tick** (a whole number of seconds) divides every cycle in the group. It likes the tick to be as large as possible.

There are `q` orders:

- `1 l r x`: rush hour. Every cycle longer than `x` among signals `l` to `r` is cut to `x`. The others stay as they are.
- `2 p c`: signal `p` is replaced by a new one with the cycle `c`.
- `3 l r d`: a planner asks a question. Suppose `d` extra seconds were added to every cycle from signal `l` to signal `r`. What would be the largest tick for this group?

A question is only a thought: it changes no cycle.

**For every order of type 3, find the largest whole number that divides `c_i + d` for every signal `i` from `l` to `r`.**

Write the function `commonTicks(n, cycle, orders)` (in Python and C: `common_ticks`) that returns the answers in order.
