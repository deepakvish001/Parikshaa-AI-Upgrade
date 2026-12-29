A town has `n` squares and `m` lanes. Each lane joins two squares, can be walked either way, and is **red** (`R`) or **blue** (`B`). Lanes are numbered `1` to `m`.

Find one **closed round**: it walks every lane **exactly once** and comes back to where it started. **Two lanes walked one after the other must have different colours**, and this also holds for the last and the first lane.

**Find such a round, or report that none exists.** A square may be visited many times. Squares with no lane do not matter. If several rounds work, print any one.

Write the function `alternatingRound(n, lanes)` (in Python and C: `alternating_round`) that returns the lane numbers in walking order, or an empty result if there is no round.
