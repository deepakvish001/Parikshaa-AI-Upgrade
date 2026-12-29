**Find the largest total money the factory can earn.**

- One machine works on days `1, 2, 3, ...`. It **rests** on every day whose number is a multiple of `p`.
- On every other day it can finish exactly one order.
- There are `n` orders. Order `i` pays `v` rupees if it is finished on day `d` or earlier, and nothing after that.
- The factory may skip any order.

Write `bestProfit(n, p, orders)` (in Python and C: `best_profit`).
