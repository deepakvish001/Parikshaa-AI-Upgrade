**Find `M`, the largest number of crystals that can be grown in `n` days, and for every day whether it is harmless.** There is one furnace and `m` crystals. Crystal `i` needs the furnace for one full day, one of the days `l[i], l[i]+1, ..., r[i]`. On one day at most one crystal grows. Some crystals may not be grown at all.

A day is **harmless** if, with the furnace closed on only that day, `M` crystals can still be grown. A completely new plan may be made after the closed day is known.

Write `closableDays(n, windows)` (in Python and C: `closable_days`) that returns `M` and a string of `n` characters: character `d` is `1` if day `d` is harmless and `0` if not.
