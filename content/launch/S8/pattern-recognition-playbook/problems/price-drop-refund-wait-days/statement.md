**For every day, find how many days its buyer waits for a refund.** If the price never falls that low later, write `0` for that day.

The price of a phone model on each of `n` days is `price[i]`. A buyer on day `i` gets a refund on the **first later day** whose price is at most `price[i] - c`, that is, lower by at least `c` rupees.

Write the function `refundWait(price, c)` (in Python and C: `refund_wait`) that returns the `n` waits in order of days.
