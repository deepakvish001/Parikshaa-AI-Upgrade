**Find the total number of pencils paid for over all `q` orders.**

In one order, after every `k` pencils paid for, the next one is **free**: every full group of `k + 1` pencils costs only `k`. Order `i` asks for `x[i]` pencils. Pencils of different orders are never counted together.

Write `totalPaid(q, k, x)` (in Python and C: `total_paid`), which returns this number.
