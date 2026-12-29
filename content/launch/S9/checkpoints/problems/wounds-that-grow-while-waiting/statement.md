**Find the earliest minute at which all `n` dressings can be finished, and print its remainder modulo `1000000007`.** Find the truly smallest minute first, and take the remainder only after that.

- One patient is dressed at a time. If patient `i` is **started** at minute `T`, the dressing takes `a_i + b_i × T` minutes.
- The first starts at minute `0`, and each next one the moment the previous one ends.
- The order of patients is free.

Write the function `lastMinute(a, b)` (in Python and C: `last_minute`) that returns this remainder.
