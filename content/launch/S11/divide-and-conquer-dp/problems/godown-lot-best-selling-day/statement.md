The price of the next `n` days is known: on day `j` a lot sells for `price[j]` rupees. A new lot arrives on **every** day, and each lot is judged on its own.

Keeping a lot costs rent that only gets dearer: the first night costs `fee[1]`, the second `fee[2]`, and so on, with `fee[1] ≤ fee[2] ≤ ... ≤ fee[n-1]`. So a lot that arrives on day `i` and is sold on day `j ≥ i` earns `price[j] - (fee[1] + ... + fee[j-i])`.

**For every arrival day `i`, find the selling day `j` that earns the most.** If several earn the same, take the earliest. Every lot must be sold by day `n`.

Write the function `bestDays(n, price, fee)` (in Python and C: `best_days`) that returns these `n` days.
