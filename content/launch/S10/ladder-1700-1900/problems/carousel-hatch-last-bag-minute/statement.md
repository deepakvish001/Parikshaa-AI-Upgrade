A luggage carousel has `L` stops, and it takes `L` minutes to go once around. A bag standing on stop `p` passes the only exit hatch at the minutes `p, p + L, p + 2L, ...`. A loader can take a bag only when it is at the hatch, and **at most one bag in any minute**.

There are `n` bags, and bag `i` stands on stop `p_i`. Several bags may stand on the same stop. **Before minute `0`** you may move **at most `k` bags**, each to any stop.

**Find the smallest minute by which all the bags can be taken**, that is, the minute in which the last bag leaves.

Write the function `lastMinute(n, L, k, p)` (in Python and C: `last_minute`) that returns it.
