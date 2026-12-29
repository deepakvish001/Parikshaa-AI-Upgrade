You know the price of a sack of onions for the next `n` days. You may make **at most one deal**: buy one sack on day `b` and sell it on a later day `s`. **Find the largest profit, and the buy day and sell day that give it.**

- The sack must dry first, so `s - b` must be **at least** `k` days.
- Rent is `c` rupees for every day between buying and selling.
- The profit is `price[s] - price[b] - c * (s - b)`.
- A deal is made only if its profit is more than 0. If no allowed deal earns more than 0, the answer is `0 0 0`.
- Among deals with the largest profit, take the smallest `s - b` (shortest storage). If still tied, take the smallest sell day `s`.

Write the function `bestDeal(k, c, price)` (in Python and C: `best_deal`) that returns the profit, the buy day and the sell day. Days are numbered from 1.
