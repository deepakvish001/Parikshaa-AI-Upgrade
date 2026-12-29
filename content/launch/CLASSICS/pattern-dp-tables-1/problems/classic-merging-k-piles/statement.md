Merge a row of sacks into **one** sack at the smallest total cost.

In one move you pick **exactly** `k` sacks that stand next to each other and pour them into one new sack, which stands in their place. The move costs as many rupees as the number of kilos poured in that move.

**Find the smallest total cost to end with exactly one sack.** If it cannot be done, answer `-1`.

Write the function `leastCost(k, sacks)` (in Python and C: `least_cost`) that returns this cost.
