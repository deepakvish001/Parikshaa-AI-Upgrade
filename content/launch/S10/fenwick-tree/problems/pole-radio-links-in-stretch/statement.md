There are `n` poles in a straight line, and pole `i` has height `h[i]`. A radio box sits on top of every pole.

Poles `i < j` can **talk directly** if every pole strictly between them is **strictly lower than both** `h[i]` and `h[j]`. Neighbouring poles have nothing between them, so they can always talk.

There are `q` questions. A question `l r` asks: **how many pairs of poles `i < j` with `l ≤ i` and `j ≤ r` can talk directly?**

Write the function `linksInside(n, height, asks)` (in Python and C: `links_inside`) that returns the answers in order.
