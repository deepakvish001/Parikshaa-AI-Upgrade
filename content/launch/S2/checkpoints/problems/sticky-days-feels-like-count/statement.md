A weather app notes the temperature `t[i]` and the humidity `h[i]` of `n` days. Humid air feels hotter. The app says a day **feels like** `t + (h - 60) / 4` degrees when `h` is more than `60`, using whole-number division (drop the remainder). Otherwise it feels like just `t`.

**Count the days that feel like `limit` degrees or more.**

Write the function `hotDays(t, h, limit)` (in Python and C: `hot_days`) that returns this count.
