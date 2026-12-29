Trade crates over `n` days for the largest total profit.

- On day `i` one crate costs `p_i`, the same for buying and selling.
- Hold **at most one** crate. On a day, buy if you have none, or sell the one you have.
- A crate kept overnight costs `rent` rupees for **every night**.
- **Every sale** costs a `fee` of rupees.
- You start with no crate, and a crate left at the end earns nothing. You have enough money at any price.

**Return the largest total profit:** sales minus buying, rent and fees.

Write the function `bestProfit(prices, rent, fee)` (in Python and C: `best_profit`) that returns it.
