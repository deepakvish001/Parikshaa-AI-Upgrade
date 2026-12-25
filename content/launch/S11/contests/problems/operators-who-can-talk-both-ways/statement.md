`n` night operators sit at the `n` dishes of a radio array. Dishes are joined by `n - 1` tunnels, and there is a way between every two dishes. The distance of two dishes is the number of tunnels on the way between them.

The handset of operator `i` can send up to distance `r[i]`. Two operators can talk only if **each of them can reach the other**: operator `u` must be within the range of `v`, and `v` within the range of `u`.

**Count the pairs of different operators who can talk.** A pair `(u, v)` and `(v, u)` is one pair.

Write the function `talkingPairs(n, r, edges)` (in Python and C: `talking_pairs`) that returns the number.
