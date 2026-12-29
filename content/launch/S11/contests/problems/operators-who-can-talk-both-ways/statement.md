`n` operators sit at the `n` dishes of a radio array. Dishes are joined by `n - 1` tunnels, with a way between every two. The distance of two dishes is the number of tunnels on the way.

The handset of operator `i` sends up to distance `r[i]`. Two operators can talk only if **each can reach the other**: `u` must be within the range of `v`, and `v` within the range of `u`.

**Count the pairs of different operators who can talk.** A pair `(u, v)` and `(v, u)` is one pair.

Write the function `talkingPairs(n, r, edges)` (in Python and C: `talking_pairs`) that returns the number.
