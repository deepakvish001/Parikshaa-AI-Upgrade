A long grain godown has `n` sacks in one row, at positions `1` to `n`. Sack `i` holds crop type `crop[i]`. The godown must be cut into exactly `k` **bays**: each bay is an unbroken, non-empty stretch of sacks, and every sack is in one bay.

Inside a bay, each crop type that is present gets its own conveyor belt, running from the first sack of that type **in the bay** to the last one. Its length is the difference of their positions, so a single sack needs length `0`. Belts of different bays are never joined.

**Find the smallest possible total belt length.**

Write the function `beltLength(n, k, crop)` (in Python and C: `belt_length`) that returns it.
