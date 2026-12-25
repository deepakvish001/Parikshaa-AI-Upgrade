Ek coaching class `s` students ko ek test deti hai aur result list ke neeche kuch numbers chhapti hai. Marks `x` ke liye:

- **mean**;
- **sample standard deviation**: mean se distances ke squares jodo, `s - 1` se divide karo (`s` se nahi), square root lo;
- **cut-off**, yaani `p`-th percentile: marks sort karo, position `(s - 1) * p / 100` par jao (0 se gino), aur agar ye position do marks ke beech aaye, to neeche wale se upar wale ki taraf utne hi fraction aage badho;
- un students ki ginti jinke marks cut-off se **strictly upar** hain.

**`report(marks, p)` likho.** `marks` 1D integer NumPy array hai aur `p` integer. `(mean, sd, cut, above)` return karo.
