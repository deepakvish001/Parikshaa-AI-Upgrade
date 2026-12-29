A menu has `n` items; item `i` costs `a_i` rupees, and many items cost the same: several for 10 rupees, several for 15, and so on. An order takes each item **at most once** and totals **exactly** `k`. Two orders are the **same** if they have the same list of prices: with prices `10 5 10`, both ways of buying 10 and 5 are the order `5 10`.

**Print every distinct order with total `k`, then the number of distinct orders.**

- One order per line, prices in **increasing** order.
- Lines in **dictionary order**, comparing prices as numbers: `1 1 3` before `1 2 2`, `2 3` before `5`.
- If there is no order, print only `0`.

Write a recursive function `buildOrders(a, start, left, cur, out)` (in Python and C: `build_orders`) on the **sorted** prices:

- if `left = 0`, `cur` is an order: save it;
- otherwise loop `i` from `start` to `n − 1` and try `a[i]` next. Skip `a[i]` when `i > start` and `a[i] = a[i − 1]`. Stop when `a[i] > left`.

Up to 25 items give `2^25`, over 33 million, sets. At most 5000 orders total `k`, and at most 100000 different price lists total at most `k`: a search that never builds the same list twice is fast.
