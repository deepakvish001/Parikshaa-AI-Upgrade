For each query, find where a train is after `k` stops towards the terminus. There are `n` stations. All lines lead to one **terminus**, and every other station has exactly one **next station** on the way there. Following the next stations always reaches the terminus. Station numbers are in no particular order.

A query `v k` means: a train starts at station `v` and moves towards the terminus.

**For every query, find the station where the train is after exactly `k` stops. If the line ends before the train makes `k` stops, the answer is `-1`.**

Write the function `kthStop(n, up, queries)` (in Python and C: `kth_stop`). `up[i]` is the next station after station `i`, and it is `0` for the terminus. Return the answers in the order of the queries.
