A laboratory has one furnace for growing crystals and a plan for the next `n` days. There are `m` crystals to grow. Crystal `i` needs the furnace for one full day, and that day must be one of the days `l[i], l[i]+1, ..., r[i]`. On one day the furnace can grow at most one crystal.

Let `M` be the largest number of crystals that can be grown in the `n` days. It is fine if some crystals cannot be grown at all.

An inspector wants to close the furnace on exactly one day. The laboratory may make a completely new plan after it hears which day is closed. A day is **harmless** if the laboratory can still grow `M` crystals when that day is closed.

**Find `M`, and find for every day whether it is harmless.**

Write the function `closableDays(n, windows)` (in Python and C: `closable_days`) that returns `M` and a string of `n` characters: character `d` is `1` if day `d` is harmless and `0` if it is not.
