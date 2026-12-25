A coin museum shows `n` coins in one long row of trays, one coin in each tray. The coin in tray `i` was struck at mint `mint[i]`.

A guide wants to tell stories about two mints. For a question `(a, b)`, a **story pair** is a pair of trays `i < j` with `j - i ≤ D` such that the coin in tray `i` is from mint `a` and the coin in tray `j` is from mint `b`. The number `D` is the same for all questions. The order matters: mint `a` comes first. `a` and `b` may be the same mint.

**For each of the `q` questions, count the story pairs.**

Write the function `mintPairs(n, D, mint, a, b)` (in Python and C: `mint_pairs`) that returns the counts in the order of the questions.
