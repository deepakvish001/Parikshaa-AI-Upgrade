In the wedding season, one order comes to Noor's shop every day, for `n` days. Order `i` has three numbers: `pay_i`, `penalty_i` and `rest_i`.

If Noor is **free** on day `i`, she chooses:
- **Accept:** she earns `pay_i`, and is busy for the next `rest_i` days.
- **Refuse:** the customer is upset, and she loses `penalty_i`.

Orders that come while she is busy go away quietly: no pay and no penalty.

**Find the largest final balance** (all pay minus all penalties). It can be negative.

Write the function `bestBalance(pay, penalty, rest)` (in Python and C: `best_balance`) that returns it.
