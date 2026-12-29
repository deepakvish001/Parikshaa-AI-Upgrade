Flip signs over blocks of length `k` or `m` to make the sum as large as possible.

- A beam has `n` slots. `a[i] = +w` for a stone of `w` kg on the left, `a[i] = -w` for one on the right. The **reading** is the sum of all `a[i]`.
- There are two bars, lengths `k` and `m`. A move lays one bar over exactly that many neighbouring slots and turns it, so every `a[i]` under it changes sign.

**Find the largest reading.** You may make any number of moves, also none, using each bar as often as you like.

Write the function `bestReading(n, k, m, a)` (in Python and C: `best_reading`) that returns that reading.
