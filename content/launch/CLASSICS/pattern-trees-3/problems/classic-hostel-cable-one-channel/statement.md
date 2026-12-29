For each pair of rooms, find how few cables on the way between them must change so that all have the same channel. `n` rooms are joined by `n - 1` cables, so there is exactly one way between any two rooms. Every cable is set to a **channel** from `1` to `40`.

For a call between `u` and `v`, all cables on the way from `u` to `v` must be on **the same channel**. Any of those cables may be reset to any channel.

**For every pair `u v`, find the fewest cables that must be reset.** The pairs are only questions: no cable really changes, so each pair starts from the channels given.

Write the function `fewestChanges(n, cables, queries)` (in Python and C: `fewest_changes`). Each cable is `(a, b, c)`: it joins rooms `a` and `b` and is on channel `c`. Return the answers in the order of the queries.
