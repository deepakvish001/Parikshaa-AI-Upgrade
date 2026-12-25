A cricket scorer has the runs of `n` overs in a row: `r[i]` runs in over `i`.

A **spell** is a stretch of overs that are next to each other. The coach likes a spell if it has **at least `L` overs** and its total runs can be **split equally among `k` players**, that is, the total is divisible by `k`. A total of `0` counts as divisible.

**Count the spells the coach likes.** Spells with a different first or last over are different.

Write the function `evenSpells(n, k, L, r)` (in Python and C: `even_spells`) that returns this count.
