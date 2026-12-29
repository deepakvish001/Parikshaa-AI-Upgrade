Decide which orders to accept over `n` days for the largest final balance.

- One order comes every day. Order `i` has `pay_i`, `penalty_i` and `rest_i`.
- If free on day `i`, **accept**: earn `pay_i`, and be busy for the next `rest_i` days.
- Or **refuse**: lose `penalty_i`.
- Orders that come while busy go away: no pay and no penalty.

**Return the largest final balance** (all pay minus all penalties). It can be negative.

Write the function `bestBalance(pay, penalty, rest)` (in Python and C: `best_balance`) that returns it.
