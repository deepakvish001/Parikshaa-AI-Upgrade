Meher buys cloth in another town. She has a very long travel plan and already knows the `n` days on which she will travel. The days are numbered 1, 2, 3 and so on. The railway sells `k` kinds of pass. Pass number `j` costs `prices[j]` rupees and works for `lengths[j]` days.

A pass of length `L` bought for day `d` works on `L` days in a row: `d, d+1, ..., d+L-1`. She may buy any number of passes of any kind, and passes may overlap. The kinds come in no order, and a longer pass may even be cheaper than a shorter one.

**Find the least money that covers every travel day.**

Write the function `cheapestPasses(days, lengths, prices)` (in Python and C: `cheapest_passes`) that returns this amount.
