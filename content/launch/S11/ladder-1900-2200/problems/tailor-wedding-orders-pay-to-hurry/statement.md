It is wedding season and a tailor has `n` orders. She works on one order at a time, without breaks, starting when the shop opens at minute 0, in any order she likes.

Order `i` normally takes `a[i]` minutes and must be finished **by** minute `d[i]`. She has two ways to gain time, both in whole minutes:

- **A helper on one order.** Every minute saved on order `i` costs `c[i]` rupees. The order can never take less than `b[i]` minutes.
- **Opening the shop early.** She may start up to `E` minutes before minute 0. The first early minute costs `e` rupees, the second `2e`, and the `k`-th costs `k · e`, because waking up earlier and earlier gets harder. The deadlines do not move.

**Find the smallest total payment so that every order is finished in time.** If it cannot be done even with all the help, the answer is `-1`.

Write the function `minPayment(n, E, e, a, b, d, c)` (in Python and C: `min_payment`) that returns this amount.
