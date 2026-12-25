Raju loads tomatoes on his cart in the morning. Then `n` buyers come, one after another. When buyer `i` arrives and the cart has `s` tomatoes, the buyer takes `floor(s / d[i])` of them as a share, and then `c[i]` more. **The cart must never run short**: after each buyer it must hold 0 or more.

At closing time at least `F` tomatoes must be left for his home.

**Find the smallest number of tomatoes he can load in the morning.** If that number is more than `10^15`, print `-1`.

Write the function `morningStock(F, d, c)` (in Python and C: `morning_stock`).
