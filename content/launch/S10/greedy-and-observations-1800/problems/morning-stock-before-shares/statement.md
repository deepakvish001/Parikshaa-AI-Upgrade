Find the smallest number of tomatoes to load so the cart never runs short and enough remain at the end.

`n` buyers come one after another. When buyer `i` arrives and the cart has `s` tomatoes, the buyer takes `floor(s / d[i])` of them as a share, and then `c[i]` more. After each buyer the cart must hold 0 or more.

At the end at least `F` tomatoes must be left.

**Return the smallest number to load at the start.** If that number is more than `10^15`, print `-1`.

Write the function `morningStock(F, d, c)` (in Python and C: `morning_stock`).
