Salim sells mangoes. The market price of one crate on day `i` is `price[i]`. He will buy **one** raw crate on some day, keep it in a rented godown, and sell it on a later day.

The crate needs at least `d` days to ripen: if he buys on day `i`, he can sell only on a day `j` with `j - i ≥ d`. The godown charges `c` rupees for every day between buying and selling, so his profit is `price[j] - price[i] - c × (j - i)`.

**Find the largest profit he can make.** He may also choose not to trade. So if no allowed trade gives a profit above zero, the answer is `0`.

Write the function `bestProfit(price, d, c)` (in Python and C: `best_profit`).
