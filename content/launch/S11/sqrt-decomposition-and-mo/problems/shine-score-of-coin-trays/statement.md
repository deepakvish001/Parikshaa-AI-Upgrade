A coin museum has `n` trays in a row. Tray `i` holds one coin, and `year[i]` is the year stamped on it.

The museum gives every section of trays a **shine score**. Look only at the coins in trays `l` to `r`. The score is the **largest number `h` such that at least `h` different years each have at least `h` coins** in this section.

**For each of the `q` sections, find its shine score.**

Write the function `shineScores(year, l, r)` (in Python and C: `shine_scores`) that returns the scores in the order of the sections.
