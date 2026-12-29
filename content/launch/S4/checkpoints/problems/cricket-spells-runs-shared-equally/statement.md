**Count the spells the coach likes.** Write the function `evenSpells(n, k, L, r)` (in Python and C: `even_spells`) that returns this count.

Over `i` of `n` overs has `r[i]` runs. A **spell** is a stretch of consecutive overs. The coach likes it if it has **at least `L` overs** and its total runs can be **split equally among `k` players**, that is, the total is divisible by `k`. A total of `0` counts as divisible. Spells with a different first or last over are different.
