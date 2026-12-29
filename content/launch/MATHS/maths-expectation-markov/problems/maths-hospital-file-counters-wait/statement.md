A file must pass `n` counters in order, `1, 2, ..., n`. It is at one counter each day, and on that day exactly one thing happens at counter `i`:

- with probability `f[i]` percent it moves to counter `i + 1` (after counter `n` it is finished, call this place `n + 1`);
- with probability `s[i]` percent it stays at counter `i`;
- otherwise it is sent back to counter `b[i]` (`b[i] ≤ i`) and must pass every counter from there again.

The days are independent. For `q` questions: **if the file is at counter `x` now, what is the expected number of days until it first reaches `y`** (`x < y ≤ n + 1`)? Expected means the probability-weighted average.

Each answer is a fraction `a/b`. Give `a * b^(-1)` modulo `998244353`, where `b^(-1)` gives `1` when multiplied by `b`.

Write the function `counterDays(n, f, s, b, queries)` (in Python and C: `counter_days`) that returns the answers in order.
