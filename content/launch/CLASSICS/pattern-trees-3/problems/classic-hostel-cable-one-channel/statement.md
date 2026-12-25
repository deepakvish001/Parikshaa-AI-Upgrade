A hostel has `n` rooms. They are joined by `n - 1` network cables, so there is exactly one way along the cables between any two rooms. Every cable is set to a **channel**, a number from `1` to `40`.

For a video call between rooms `u` and `v`, all cables on the way from `u` to `v` must be on **the same channel**. The warden may reset any of those cables to any channel.

**For every pair `u v`, find the fewest cables that must be reset.** The pairs are only questions: no cable really changes, so each pair starts from the channels given.

Write the function `fewestChanges(n, cables, queries)` (in Python and C: `fewest_changes`). Each cable is `(a, b, c)`: it joins rooms `a` and `b` and is on channel `c`. Return the answers in the order of the queries.
