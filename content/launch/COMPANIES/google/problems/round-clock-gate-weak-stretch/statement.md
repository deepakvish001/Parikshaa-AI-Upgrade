A godown gate in Indore is watched day and night. One day has `m` minutes, numbered `0` to `m - 1`, and after minute `m - 1` comes minute `0` again. The same shifts repeat every day.

There are `n` shifts. A shift `s e` means one guard is at the gate from the start of minute `s` until the start of minute `e`, so minute `e` itself is **not** covered. If `e < s`, the shift runs past the end of the day. If `e == s`, the guard stays the **whole day**.

A minute is **weak** if fewer than `k` guards are at the gate. A stretch is a run of weak minutes one after another on the round clock, so it may go from the end of the day into its beginning.

**Find the longest weak stretch: its first minute and its length.** If several stretches are the longest, take the one with the smallest first minute. If no minute is weak, the answer is `-1 0`. If every minute is weak, the answer is `0 m`.

Write the function `weakStretch(m, k, shifts)` (in Python and C: `weak_stretch`) that returns the first minute and the length.
