`n` trays stand in a row, and tray `i` holds one coin of year `year[i]`. In trays `l` to `r`, coins are paired so that each pair has **the same year**, as long as possible. A year with an odd number of coins there leaves one over: it is an **unpaired year**.

**For each of the `q` questions `(l, r, k)`, find the `k`-th smallest unpaired year of the section, or `-1` if the section has fewer than `k` unpaired years.** Every question starts fresh.

Write the function `unpairedYears(year, l, r, k)` (in Python and C: `unpaired_years`) that returns the answers in the order of the questions.
