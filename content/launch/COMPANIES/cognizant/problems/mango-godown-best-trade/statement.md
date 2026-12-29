Find the best profit from one buy and one later sell. The price of a crate on day `i` is `price[i]`. You buy **one** raw crate, store it, and sell it later.

It needs `d` days to ripen: if you buy on day `i`, you can sell only on a day `j` with `j - i ≥ d`. Storage costs `c` rupees for every day between buying and selling, so the profit is `price[j] - price[i] - c × (j - i)`.

**Find the largest profit.** You may choose not to trade, so if no allowed trade gives a profit above zero, the answer is `0`.

Write the function `bestProfit(price, d, c)` (in Python and C: `best_profit`).
