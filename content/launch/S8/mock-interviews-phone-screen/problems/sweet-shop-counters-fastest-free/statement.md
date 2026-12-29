**Find the second at which the last bill is finished, and the counter that served the most customers** (the smallest number if tied).

- There are `c` billing counters. Counter `j` needs `speed[j]` seconds for **each item**.
- Customers stand in **one line** in the order they arrive. Customer `i` arrives at second `arrive[i]` with `items[i]` items.
- The customer at the front goes to a counter as soon as one is free.
- If several counters are free then, the customer picks the one with the **smallest `speed`** (the fastest), and among equal speeds the smallest counter number.
- A counter that finishes at some second is free at that same second.
- A chosen counter stays busy for `items × speed` seconds.

Write the function `billingDay(c, speed, arrive, items)` (in Python and C: `billing_day`) that returns the two values.
