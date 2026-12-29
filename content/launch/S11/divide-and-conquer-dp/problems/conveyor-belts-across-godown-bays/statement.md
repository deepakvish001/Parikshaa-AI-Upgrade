`n` sacks lie in a row at positions `1` to `n`, and sack `i` holds crop type `crop[i]`. Cut the row into exactly `k` **bays**: each an unbroken, non-empty stretch of sacks, every sack in one bay.

Inside a bay, each crop type present gets its own belt, from the first sack of that type **in the bay** to the last one. Its length is the difference of their positions, so a single sack needs length `0`. Belts of different bays are never joined.

**Find the smallest possible total belt length.**

Write the function `beltLength(n, k, crop)` (in Python and C: `belt_length`) that returns it.
