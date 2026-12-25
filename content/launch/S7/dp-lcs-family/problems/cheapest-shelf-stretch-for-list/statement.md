A market row has `n` stalls. Stall `i` sells one item, written as a letter of the string `s`, and renting that stall for the day costs `cost[i]`. Farida wants to rent one **unbroken stretch** of stalls. Her buying list `t` must be possible inside it: walking forward through the stretch, she buys the items of `t` **in order**, one stall each. She pays rent for every stall of the stretch, also the ones she skips.

**Find the smallest total rent of such a stretch, and the position of its first stall** (counted from 1). If several stretches have the smallest rent, take the smallest first position. If no stretch works, the answer is `-1 0`.

Write the function `cheapestStretch(s, t, cost)` (in Python and C: `cheapest_stretch`) that returns the two numbers.
