A coach is writing a batting order of `n` places. Each place gets a left hander `L` or a right hander `R`, and there are plenty of both.

The coach has a favourite pattern `p`, a short word of `L` and `R`. The pattern **appears** at a place if the next `m` places of the order, starting there, spell `p`, where `m` is its length. Appearances **may overlap**: in `LLL` the pattern `LL` appears twice.

**Count the batting orders in which `p` appears exactly `k` times.** The count can be huge, so print it modulo `1000000007`.

Write the function `countOrders(n, k, p)` (in Python and C: `count_orders`) that returns it.
