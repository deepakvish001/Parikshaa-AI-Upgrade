Simulate billing counters where a customer leaves if the wait would be too long.

There are `k` counters, all free at minute `0`. Customer `i` arrives at minute `arrive` and needs `need` minutes of billing. The arrival minutes never go down.

- Each customer takes the counter that gets free the earliest.
- Billing starts at the arrival minute if that counter is already free, and otherwise when it gets free.
- If the customer would have to wait **more than `p` minutes**, the customer leaves at once and takes no counter.

**Return how many customers are billed, and the minute at which the last bill ends.**

Write the function `billing(k, p, customers)` that returns the two numbers.
