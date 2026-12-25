A potter has `n` pots. Their heights are all different: `1, 2, ..., n`. On market day all of them stood in one straight row.

Before that, his daughter tied a slip to every pot. After the row was made, the slip of a pot says **how many of the pots right next to it are taller than it**. A pot inside the row has two pots next to it, and a pot at an end has only one.

Now the row is gone. Only the slips are left, and some of them are smudged. A smudged slip is written as `-1` and may stand for any number.

**Count the rows of the `n` pots that agree with every readable slip, modulo 998244353.**

Write the function `countRows(n, slips)` (in Python and C: `count_rows`), where `slips[i]` belongs to the pot of height `i + 1`.
