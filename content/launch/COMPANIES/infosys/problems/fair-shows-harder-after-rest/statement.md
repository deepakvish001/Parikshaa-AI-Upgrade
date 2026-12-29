A performer has `n` shows in a fixed order. Show `i` has difficulty `d[i]` and earns `c[i]` coins. She picks some and performs them **in list order**. **Find the largest total number of coins she can earn.**

For every two picked shows performed one after the other, first `j` then `i`:

- the difficulty rises by **at least `L` and at most `H`**: `L ≤ d[i] - d[j] ≤ H`, and
- **at least `G` shows of the list lie between them**: `i - j - 1 ≥ G`.

The first picked show has no condition. She may pick just one.

Write the function `maxCoins(n, L, H, G, d, c)` (in Python and C: `max_coins`) that returns this total.
