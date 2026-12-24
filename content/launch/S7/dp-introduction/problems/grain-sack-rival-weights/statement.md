A trader has `n` sacks of grain in the market. Each sack weighs a whole number of kilos, and a sack of weight `w` sells for `w` rupees. The market has a strange rule for the day, with a number `d`: two sacks he sells must either weigh the same, or their weights must differ by **more than** `d` kilos. So if he sells a sack of weight `w`, he may not sell any other weight from `w - d` to `w + d`.

**Find the most money he can earn today.**

Write the function `bestEarning(weights, d)` (in Python and C: `best_earning`) that returns this amount.
