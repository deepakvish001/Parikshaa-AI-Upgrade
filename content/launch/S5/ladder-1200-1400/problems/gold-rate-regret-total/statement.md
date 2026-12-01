Prakash ji runs a small jewellery shop in Zaveri Bazaar, Mumbai. Every evening he writes the price of 10 grams of gold in his diary. Over `n` days the diary has the prices `p[0], p[1], ..., p[n - 1]`, in rupees, in the order of the days.

His customers love to talk about one thing: **regret**. A customer who bought gold on day `i`, and then sees a **lower** price on a later day `j`, regrets the difference. For every pair of days `i < j`:

- if `p[i] > p[j]`, the pair has a regret of `p[i] - p[j]` rupees;
- if `p[i] ≤ p[j]`, the pair has no regret (a regret of 0). Equal prices give no regret.

The **total regret** of the diary is the sum of the regrets of **all** pairs of days.

For example, with the prices `5 3 8 2 6` the pairs with a regret are `5` and `3` (2), `5` and `2` (3), `3` and `2` (1), `8` and `2` (6), and `8` and `6` (2). The total regret is `14`.

**Print the total regret of the diary.**

Write the function `totalRegret(p)`, which returns the total regret. In Python and C the name is `total_regret`. With up to `100000` days there are about `5 · 10^9` pairs, so checking every pair is far too slow.
