A factory has one machine. Days are numbered `1, 2, 3, ...`. The machine **rests** on every day whose number is a multiple of `p`. On every other day it can finish exactly one order.

There are `n` orders. Order `i` pays `v` rupees if it is finished on day `d` or earlier, and pays nothing after that. The factory may skip any order.

**Find the largest total money the factory can earn.**

Write the function `bestProfit(n, p, orders)` (in Python and C: `best_profit`).
