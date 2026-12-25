Harjeet sells mangoes from his farm shop. He has `n` crates, and they weigh `1, 2, ..., n` kilograms, one crate of each weight. He keeps them in one row.

His shop helper says a row is **fair** when no crate weighs exactly the average of two crates that stand on its two sides. In other words, there must be no three positions `i < k < j` with `2 · row[k] = row[i] + row[j]`. The three crates need not be next to each other.

**Print a fair row that uses every weight from `1` to `n` exactly once.** Every `n` has such a row. If there are several, print any one of them.

Write the function `arrange(n)` that returns the row. One input holds `t` separate cases.
