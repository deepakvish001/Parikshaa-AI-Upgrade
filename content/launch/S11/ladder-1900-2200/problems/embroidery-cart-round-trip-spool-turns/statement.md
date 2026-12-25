The embroidery market has `n` stalls and `m` **one-way** lanes. A thread cart carries a spool with `k` marks, numbered `0` to `k-1`. Riding lane `i` from stall `u[i]` to stall `v[i]` turns the spool forward by `t[i]` marks (after mark `k-1` comes mark `0`).

A **round** from stall `s` starts at `s`, rides at least one lane and ends at `s`. It may use stalls and lanes many times. Stall `s` is **risky** if some round from `s` leaves the spool on a different mark from the one it started on.

**Count the risky stalls.**

Write the function `countStalls(n, k, u, v, t)` (in Python and C: `count_stalls`) that returns this count.
