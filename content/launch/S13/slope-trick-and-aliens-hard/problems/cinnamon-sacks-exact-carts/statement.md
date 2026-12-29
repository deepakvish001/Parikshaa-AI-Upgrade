**Find the least total wear of loading sacks on exactly `k` carts, and one loading with that wear.** There are `n` sacks in a row, sack `i` weighs `weight[i]` kg; an empty sack weighs `0` kg but still travels.

The row is cut into `k` parts in order: the first on cart `1`, the next on cart `2`, and so on. Every cart carries at least `least` sacks.

A cart with total load `s` kg wears `s · s` units.

Write `loadCarts(n, k, least, weight)` (in Python and C: `load_carts`) that returns the wear and the number of sacks on each cart.
