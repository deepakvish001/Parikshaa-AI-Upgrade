On the first day of term a book shop opens `k` billing counters. All are free at minute `0`. Customers come one after another: customer `i` arrives at minute `arrive` and needs `need` minutes of billing. The arrival minutes never go down.

Each customer takes the counter that gets free the earliest. Billing starts at the arrival minute if that counter is already free, and otherwise when it gets free. But if the customer would have to wait **more than `p` minutes**, the customer walks away at once and takes no counter.

**Find how many customers are billed, and the minute at which the last bill ends.**

Write the function `billing(k, p, customers)` that returns the two numbers.
