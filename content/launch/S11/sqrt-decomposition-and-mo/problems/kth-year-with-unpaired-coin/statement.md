A coin museum has `n` trays in a row, and tray `i` holds one coin of year `year[i]`.

For a special show, the guide takes all coins of trays `l` to `r` and puts them into twin boxes: each box gets **two coins of the same year**, as long as this is possible. A year with an odd number of coins in the section leaves exactly one coin over. We call it an **unpaired year**.

**For each of the `q` questions `(l, r, k)`, find the `k`-th smallest unpaired year of the section, or `-1` if the section has fewer than `k` unpaired years.**

Every question starts fresh with the coins back in their trays. Write the function `unpairedYears(year, l, r, k)` (in Python and C: `unpaired_years`) that returns the answers in the order of the questions.
