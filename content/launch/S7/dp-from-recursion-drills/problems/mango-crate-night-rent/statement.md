Farida trades mango crates at the market for `n` days. On day `i` the price of one crate is `p_i`, the same for buying and selling.

She can hold **at most one** crate. On a day she may buy a crate if she has none, or sell the one she has. A crate kept overnight goes to a cold room, which charges `rent` rupees for **every night**. The market also takes `fee` rupees from **every sale**. She starts with no crate, and a crate left at the end earns nothing. She has enough money to buy at any price.

**Find the largest total profit:** money from sales, minus money for buying, minus rent and fees.

Write the function `bestProfit(prices, rent, fee)` (in Python and C: `best_profit`) that returns it.
