A trader in Nashik knows the price of one sack of onions for the next `n` days. He may make **at most one deal**: buy one sack on some day `b` and sell it on a later day `s`.

The sack must dry in a godown first, so `s - b` must be **at least** `k` days. The godown takes `c` rupees rent for every day between buying and selling. The profit is `price[s] - price[b] - c * (s - b)`.

**Find the largest profit, and the buy day and sell day that give it.** A deal is made only if its profit is more than 0. If no allowed deal earns more than 0, the answer is `0 0 0`.

If several deals give the largest profit, take the one with the smallest `s - b` (the shortest storage). If there are still several, take the one with the smallest sell day `s`.

Write the function `bestDeal(k, c, price)` (in Python and C: `best_deal`) that returns the profit, the buy day and the sell day. Days are numbered from 1.
