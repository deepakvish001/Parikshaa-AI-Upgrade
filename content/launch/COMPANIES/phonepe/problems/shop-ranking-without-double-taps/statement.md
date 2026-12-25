A bazaar keeps one log of all phone payments, in time order. Payment `i` was made at second `time[i]` by customer `payer[i]` to shop `shop[i]`, for `amount[i]` rupees.

People often tap twice. A payment is a **double tap** if an earlier **counted** payment has the same customer, the same shop and the same amount, and was made at most `w` seconds before it. A double tap is thrown away. Every other payment is counted. A thrown payment never blocks a later one.

Every shop gets a **total** (the sum of its counted amounts) and a **number of customers** (different customers among its counted payments).

**Rank the shops and return the first `k` of them.** A larger total comes first. For equal totals, more customers come first. If both are equal, the smaller shop number comes first. If there are fewer than `k` shops, return all of them.

Write the function `shopRanking(k, w, time, payer, shop, amount)` (in Python and C: `shop_ranking`) that returns, for each shop in rank order, its number, total and number of customers.
