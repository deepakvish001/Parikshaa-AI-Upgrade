Find the cheapest unbroken stretch of stalls in which your list can be bought in order.

There are `n` stalls in a row. Stall `i` sells one item, written as a letter of the string `s`, and renting it for the day costs `cost[i]`. You rent one **unbroken stretch** of stalls.

- Your list `t` must be possible inside it: walking forward through the stretch, you buy the items of `t` **in order**, one stall each.
- You pay rent for every stall of the stretch, also the ones you skip.

**Return the smallest total rent of such a stretch, and the position of its first stall** (counted from 1). If several stretches have the smallest rent, take the smallest first position. If no stretch works, the answer is `-1 0`.

Write the function `cheapestStretch(s, t, cost)` (in Python and C: `cheapest_stretch`) that returns the two numbers.
