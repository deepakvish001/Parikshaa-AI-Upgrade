There are `n` orders, worked one at a time, without breaks, starting at minute 0, in any order you like. Order `i` normally takes `a[i]` minutes and must be finished **by** minute `d[i]`. **Find the smallest total payment so that every order is finished in time.** If it cannot be done even with all the help, the answer is `-1`.

You can gain time in two ways, both in whole minutes:

- **A helper on one order.** Every minute saved on order `i` costs `c[i]` rupees. The order can never take less than `b[i]` minutes.
- **Starting early.** You may start up to `E` minutes before minute 0. The first early minute costs `e` rupees, the second `2e`, and the `k`-th costs `k · e`. The deadlines do not move.

Write the function `minPayment(n, E, e, a, b, d, c)` (in Python and C: `min_payment`) that returns this amount.
