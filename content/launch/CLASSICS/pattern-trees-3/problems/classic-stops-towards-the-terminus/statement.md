A railway has `n` stations. All its lines lead to one **terminus**. Every other station has exactly one **next station** on the way to the terminus, and following the next stations always reaches the terminus. The station numbers are in no particular order.

A query `v k` means: a train starts at station `v` and moves towards the terminus.

**For every query, find the station where the train is after exactly `k` stops. If the line ends before the train makes `k` stops, the answer is `-1`.**

Write the function `kthStop(n, up, queries)` (in Python and C: `kth_stop`). `up[i]` is the next station after station `i`, and it is `0` for the terminus. Return the answers in the order of the queries.
