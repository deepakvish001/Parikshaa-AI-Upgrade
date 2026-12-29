**`report(marks, p)` likho.** `marks` `s` marks ka 1D integer NumPy array hai aur `p` integer. `(mean, sd, cut, above)` return karo, jahan marks `x` ke liye:

- `mean` yaani **mean**;
- `sd` yaani **sample standard deviation**: mean se distances ke squares jodo, `s - 1` se divide karo (`s` se nahi), square root lo;
- `cut` `p`-th percentile hai: marks sort karo, position `(s - 1) * p / 100` par jao (0 se gino), aur position do marks ke beech aaye to neeche wale se upar wale ki taraf utne hi fraction aage badho;
- `above` un students ki ginti hai jinke marks cut-off se **strictly upar** hain.
