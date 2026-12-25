A blacksmith keeps `n` iron bars in a row of stands. The bar in the `i`-th stand weighs `a[i]`.

The smith and his helper can exchange the places of **any two** bars, however far apart, but only if they can carry both at once: their weights must add up to **at most `W`**. They may do this as many times as they like.

The smith wants the row to be as light at the front as possible. Of all rows they can reach, take the one whose first weight is smallest; among those, the one whose second weight is smallest, and so on.

**Print that row.**

Write the function `lightestRow(n, W, a)` (in Python and C: `lightest_row`) that returns the weights in their final order.
