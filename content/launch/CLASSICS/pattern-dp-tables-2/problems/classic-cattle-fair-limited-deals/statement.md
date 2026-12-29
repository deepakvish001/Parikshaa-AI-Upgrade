Find the largest profit from buying and selling a goat over `n` days with at most `k` deals. On day `i` a goat costs `price[i]` rupees, both to buy and to sell.

- There is room for **one goat only**, so you must sell the goat you have before you buy again.
- One deal is one buy followed later by one sell.
- You may make **at most `k` deals**, fewer, or none.

**Find the largest total profit.** The total profit is the money from all sales minus the money for all buys.

Write the function `bestProfit(k, price)` (in Python and C: `best_profit`) that returns this profit.
