A sea channel between two islands is divided into cells `1` to `L`. There are `n` fixed lamps. Lamp `i` stands in cell `x[i]` and is switched on at minute `s[i]`. From then on its light spreads one cell to each side every minute: at minute `t ≥ s[i]` it lights the cells from `x[i] - (t - s[i])` to `x[i] + (t - s[i])`.

The harbour office also has `k` spare lanterns. You may put each in any cell. All of them are switched on at minute `0` and spread in the same way.

**Find the first minute at which every cell of the channel is lit,** when the spare lanterns are placed as well as possible. Choose the places knowing all lamps and their switch-on minutes.

Write the function `firstBrightMinute(L, k, x, s)` (in Python and C: `first_bright_minute`) that returns this minute.
