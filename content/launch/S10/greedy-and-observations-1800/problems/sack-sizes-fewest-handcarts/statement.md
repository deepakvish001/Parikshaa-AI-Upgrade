For each trip limit, find the fewest handcarts needed to move all the sacks.

The sacks weigh `1, 2, 4, ..., 2^(k-1)` kg. There are `cnt[j]` sacks of `2^j` kg.

There are `n` handcarts. Handcart `i` can carry at most `cap[i]` kg in one trip. A trip may take several sacks, but a sack cannot be cut.

There are `q` plans. In plan `p` every hired handcart may make at most `trips[p]` trips.

**For each plan give the fewest handcarts that must be hired.** You choose which ones. If even all `n` are not enough, the answer for that plan is `-1`.

Write the function `fewestCarts(n, k, q, cap, cnt, trips)` (in Python and C: `fewest_carts`) that returns the `q` answers in order.
