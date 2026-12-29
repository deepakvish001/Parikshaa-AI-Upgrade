Count the strings of `L` and `R` of length `n` in which the pattern `p` appears exactly `k` times.

A batting order has `n` places, and each gets `L` or `R`. The pattern `p` is a short word of `L` and `R`. It **appears** at a place if the next `m` places, starting there, spell `p`, where `m` is its length. Appearances **may overlap**: in `LLL` the pattern `LL` appears twice.

**Return the number of orders in which `p` appears exactly `k` times, modulo `1000000007`.**

Write the function `countOrders(n, k, p)` (in Python and C: `count_orders`) that returns it.
