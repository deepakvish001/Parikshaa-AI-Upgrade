A phone shop gives **price protection**. The price of one phone model on each of `n` days is `price[i]`. A buyer on day `i` gets a refund on the **first later day** whose price is at most `price[i] - c`, that is, lower by at least `c` rupees.

**For every day, find how many days its buyer waits for the refund.** If the price never falls that low later, write `0` for that day.

Write the function `refundWait(price, c)` (in Python and C: `refund_wait`) that returns the `n` waits in order of days.
