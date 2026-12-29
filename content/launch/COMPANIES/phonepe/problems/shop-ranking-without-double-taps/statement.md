Payments come in time order: payment `i` was made at second `time[i]` by customer `payer[i]` to shop `shop[i]` for `amount[i]` rupees. **Rank the shops and return the first `k` of them.**

- A payment is a **double tap** if an earlier **counted** payment has the same customer, shop and amount, and was at most `w` seconds before it.
- A double tap is thrown away. Every other payment is counted. A thrown payment never blocks a later one.
- Each shop has a **total** (sum of counted amounts) and a **number of customers** (different customers among its counted payments).
- Larger total first; then more customers; then smaller shop number.
- If there are fewer than `k` shops, return all of them.

Write the function `shopRanking(k, w, time, payer, shop, amount)` (in Python and C: `shop_ranking`) that returns, for each shop in rank order, its number, total and number of customers.
