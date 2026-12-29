`n` trays stand in a row, and the coin in tray `i` is from mint `mint[i]`. For a question `(a, b)`, a **story pair** is a pair of trays `i < j` with `j - i ≤ D`, where tray `i` is from mint `a` and tray `j` is from mint `b`. **For each of the `q` questions, count the story pairs.**

- The number `D` is the same for all questions.
- The order matters: mint `a` comes first.
- `a` and `b` may be the same mint.

Write the function `mintPairs(n, D, mint, a, b)` (in Python and C: `mint_pairs`) that returns the counts in the order of the questions.
