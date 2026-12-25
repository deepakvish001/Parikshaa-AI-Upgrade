A drama troupe plans a festival parade. The town has `n` squares and `m` lanes. Each lane joins two squares, can be walked in either direction, and is marked with a **red** (`R`) or **blue** (`B`) ribbon. Lanes are numbered `1` to `m`.

The director wants one **closed round**: it starts at some square, walks every lane **exactly once**, and comes back to where it started. The troupe changes costumes on every lane, so **two lanes walked one after the other must have different colours**. This also holds for the last lane and the first lane of the round.

**Find such a round, or report that none exists.** A square may be visited many times. Squares with no lane do not matter.

If several rounds work, print any one of them.

Write the function `alternatingRound(n, lanes)` (in Python and C: `alternating_round`) that returns the lane numbers in walking order, or an empty result if there is no round.
