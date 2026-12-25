A spice trader in Kannur has `n` sacks of cinnamon in a row. Sack `i` weighs `weight[i]` kg. An empty sack weighs `0` kg, but it still travels.

He loads the sacks on **exactly** `k` carts. The row is cut into `k` parts, and each part goes on one cart: the first part on cart `1`, the next part on cart `2`, and so on. The order of the sacks never changes. To keep its balance, every cart must carry at least `least` sacks.

A cart with a total load of `s` kg wears out its wheels by `s · s` units.

**Find the least total wear, and one way to load the carts that has this wear.**

Write the function `loadCarts(n, k, least, weight)` (in Python and C: `load_carts`) that returns the wear and the number of sacks on each cart.
