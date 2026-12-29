For each range of poles, count the pairs that can talk directly.

- `n` poles stand in a line; pole `i` has height `h[i]` and a radio on top.
- Poles `i < j` can **talk directly** if every pole strictly between them is **strictly lower than both** `h[i]` and `h[j]`. Neighbours can always talk.

There are `q` questions `l r`: **how many pairs `i < j` with `l ≤ i` and `j ≤ r` can talk directly?**

Write the function `linksInside(n, height, asks)` (in Python and C: `links_inside`) that returns the answers in order.
