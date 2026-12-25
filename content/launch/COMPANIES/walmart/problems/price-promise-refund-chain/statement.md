A shop sells one model of cooler and writes down its price for each of `n` days. It gives every buyer a **price promise**.

A buyer who buys on day `i` has a *paid price*, at first `price[i]`, and a waiting period of `k` days starting at day `i`. As soon as a day comes, within `k` days after the current start, whose price is **strictly lower** than the paid price, the shop refunds the difference. That day's price becomes the new paid price, and the `k` days **start again** from that day. When `k` days pass with no lower price, the promise ends. Days after day `n` do not exist.

For example, with `k = 1` and prices `30 20 10`, the buyer of day 1 gets 10 on day 2 and 10 more on day 3, 20 in all.

**For every day, find the total refund of a buyer who buys on that day.**

Write the function `refunds(k, price)` that returns the `n` totals.
