Buy as many different items as possible with budget `M` and at most `k` discount cards.

Item `i` costs `p[i]`, or `c[i]` with a card (`c[i] ≤ p[i]`). Each card works on one item, each item takes at most one card, and you buy each item at most once. You have `M` rupees.

There are `t` trips. **For each, print the largest number of items you can buy without spending more than `M`.** Cards may stay unused. If even the cheapest item is too dear, the answer is 0.

Write `mostProps(p, c, k, M)` (in Python and C: `most_props`). With up to `5·10^4` items, a table over items and cards is too slow. Money adds up past `2^31`: use 64-bit integers.
