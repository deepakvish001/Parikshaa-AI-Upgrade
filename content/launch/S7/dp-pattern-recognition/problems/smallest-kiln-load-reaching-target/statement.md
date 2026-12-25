Salma runs a pottery kiln. She has `n` orders waiting, and order `i` weighs `weight[i]` kg. An order goes into the kiln **whole or not at all**, and at most once. The kiln wastes wood unless the load is **at least** `w` kg. It has no upper limit today.

Salma wants to keep as many pots as she can for the next firing.

**Find the smallest total weight of chosen orders that is at least `w` kg.** If even all orders together are lighter than `w`, the answer is `-1`.

Write the function `smallestLoad(weight, w)` (in Python and C: `smallest_load`) that returns it.
