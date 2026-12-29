**Count the days that feel like `limit` degrees or more.**

For `n` days you have temperature `t[i]` and humidity `h[i]`. A day **feels like** `t + (h - 60) / 4` degrees when `h` is more than `60`, using whole-number division (drop the remainder). Otherwise it feels like `t`.

Write `hotDays(t, h, limit)` (in Python and C: `hot_days`), which returns this count.
