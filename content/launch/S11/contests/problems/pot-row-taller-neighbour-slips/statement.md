`n` pots of heights `1, 2, ..., n` stood in one straight row. Each pot has a slip saying **how many of the pots right next to it are taller than it**. A pot inside the row has two neighbours; a pot at an end has one.

Only the slips are left, and a smudged slip is written as `-1` and may stand for any number.

**Count the rows of the `n` pots that agree with every readable slip, modulo 998244353.**

Write the function `countRows(n, slips)` (in Python and C: `count_rows`), where `slips[i]` belongs to the pot of height `i + 1`.
