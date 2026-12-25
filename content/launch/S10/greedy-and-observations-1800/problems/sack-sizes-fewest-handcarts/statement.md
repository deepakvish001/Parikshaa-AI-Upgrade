The vegetable mandi packs onions in sacks of `1, 2, 4, ..., 2^(k-1)` kg. Today there are `cnt[j]` sacks of `2^j` kg waiting at the gate.

There are `n` handcarts. Handcart `i` can carry at most `cap[i]` kg in one trip. A trip may take several sacks, but a sack cannot be cut.

The manager has `q` plans. In plan `p` every handcart he hires may make at most `trips[p]` trips. He wants all the sacks moved.

**For each plan find the fewest handcarts he must hire.** He chooses which ones. If even all `n` handcarts are not enough, the answer for that plan is `-1`.

Write the function `fewestCarts(n, k, q, cap, cnt, trips)` (in Python and C: `fewest_carts`) that returns the `q` answers in order.
