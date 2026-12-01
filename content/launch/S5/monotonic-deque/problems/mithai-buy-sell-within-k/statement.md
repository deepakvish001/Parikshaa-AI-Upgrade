Sharma ji runs a mithai shop near the temple road in Mathura. Every morning the dairy cooperative sets the price of khoya for that day. Sharma ji already knows the prices for the next `n` days: `p[1], ..., p[n]` rupees per kilo.

He makes **one trade**: he buys a batch of khoya on some day `i` and sells the whole batch to a big sweet maker on a later day `j`. Khoya spoils fast, so it must be sold within `k` days of buying:

- `1 ≤ j − i ≤ k` (buying and selling on the same day is not allowed);
- the profit is `p[j] − p[i]` rupees per kilo. It can be negative: a loss.

His contract with the cooperative says he must make this trade exactly once. **Print the largest profit he can make.** If every allowed trade is a loss, print the smallest loss, as a negative number.

The input has `t` test cases, one per market season; answer each on its own. Write the function `bestTrade(p, k)` (in Python and C: `best_trade`) that returns the answer for one case. Checking all `k` buy days for every sell day is too slow when `n` and `k` are both near `10^5`.
