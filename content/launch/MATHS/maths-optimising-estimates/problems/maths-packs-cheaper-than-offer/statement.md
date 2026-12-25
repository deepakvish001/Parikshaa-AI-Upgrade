A grocery shop sells `n` packs of dal. Pack `i` costs `price[i]` rupees and holds `gram[i]` grams. Its **rate** is `price[i] / gram[i]`, the exact fraction, with no rounding.

`q` customers come. Each says an offer they got elsewhere: `x` rupees for `y` grams.

**For every offer, count the packs whose rate is strictly lower than `x / y`, and the packs whose rate is exactly equal to it.**

Write the function `countCheaper(n, q, price, gram, x, y)` (in Python and C: `count_cheaper`) that returns the two counts for every offer.
