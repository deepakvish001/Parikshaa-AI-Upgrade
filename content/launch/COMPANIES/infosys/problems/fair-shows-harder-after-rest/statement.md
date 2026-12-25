A street performer has a list of `n` shows for the village fair, in a fixed order. Show `i` has difficulty `d[i]` and earns `c[i]` coins.

She picks some shows and performs them **in the order of the list**. For every two shows that she performs one after the other, say first `j` and then `i`:
- the difficulty must rise by **at least `L` and at most `H`**: `L ≤ d[i] - d[j] ≤ H`, and
- she needs rest: **at least `G` shows of the list lie between them**, that is `i - j - 1 ≥ G`.

The first show she picks has no condition. She may pick just one.

**Find the largest total number of coins she can earn.**

Write the function `maxCoins(n, L, H, G, d, c)` (in Python and C: `max_coins`) that returns this total.
