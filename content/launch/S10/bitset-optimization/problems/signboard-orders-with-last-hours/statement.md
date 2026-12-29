Choose orders and their sequence so that the total painting hours of on-time orders is as large as possible.

- There are `n` orders. Order `i` needs `t[i]` hours and must be **finished by hour `d[i]`**.
- Painting starts at hour `0`, one board at a time. You may wait, but never stop a board in the middle to paint another.
- Only orders finished in time are paid, for each painting hour. Any order may be refused.

**Find the largest total painting hours of finished orders.**

Write the function `busiestHours(t, d)` (in Python and C: `busiest_hours`) that returns it.
