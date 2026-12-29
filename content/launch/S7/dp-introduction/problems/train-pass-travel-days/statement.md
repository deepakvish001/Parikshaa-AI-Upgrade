Find the least money to buy passes that cover every travel day.

You know the `n` days on which you will travel. Days are numbered 1, 2, 3 and so on. There are `k` kinds of pass: pass number `j` costs `prices[j]` rupees and works for `lengths[j]` days.

- A pass of length `L` bought for day `d` works on `L` days in a row: `d, d+1, ..., d+L-1`.
- You may buy any number of passes of any kind, and passes may overlap.
- The kinds come in no order, and a longer pass may even be cheaper than a shorter one.

**Return the least money that covers every travel day.**

Write the function `cheapestPasses(days, lengths, prices)` (in Python and C: `cheapest_passes`) that returns this amount.
