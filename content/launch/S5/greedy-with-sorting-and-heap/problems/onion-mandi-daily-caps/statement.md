Buy and sell bags over several days, within a daily limit, for the largest profit.

On day `i` a bag costs `price[i]` rupees, to buy and to sell, and you may **buy or sell at most `cap[i]` bags**. You start with no bags, can never sell a bag you do not have, and can store any number free. Bags left at the end are worth nothing.

There are `t` seasons. **For each, print the largest profit: money from sales minus money for purchases.** If prices only fall, the answer is 0.

Write `bestProfit(price, cap)` (in Python and C: `best_profit`). A day can allow up to `10^4` bags, so trading one bag at a time is too slow. The profit can pass `2^31`: use 64-bit integers.
