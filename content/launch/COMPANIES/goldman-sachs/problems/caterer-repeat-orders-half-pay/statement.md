Meena has `money` rupees and `n` clients. **Find the smallest number of orders after which her money is at least `target`.**

- Client `i` gives an order only if Meena has **at least** `need[i]` rupees at that moment (for groceries; she gets this money back).
- The first order from client `i` earns a profit of `pay[i]`.
- The **same client may order again and again**, but each new order earns half of that client's previous profit, rounded down.
- A client whose next profit is 0 stops mattering. `need[i]` stays the same.
- She does one order at a time, in any order she likes, and each profit is added to her money.

If she can never reach `target`, the answer is `-1`. If she already has enough, the answer is `0`.

Write the function `fewestOrders(money, target, need, pay)` (in Python and C: `fewest_orders`) that returns this number.
