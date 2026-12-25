In a friendly cricket match the scorer has, for each team, the runs from every ball, in order. An over is 6 balls. A team's innings may stop in the middle of an over, and the two teams may face different numbers of balls.

The sheet has one line for each over, up to the last over that **either** team started. Balls that were never bowled count as 0 runs. The first `p` overs are the powerplay.

**Write `over_sheet(a, b, p)`.** `a` and `b` are non-empty 1-D arrays of dtype `int64`: the runs ball by ball of the two teams. Return a tuple `(sheet, first, rest)`:

- `sheet`: a 2-D array of shape `(overs, 2)`; row `i` holds the runs of team A and team B in over `i + 1`;
- `first`: a 1-D array of 2 numbers, the runs of A and B in the first `p` overs (all overs if there are fewer than `p`);
- `rest`: the same for all later overs, `0 0` if there are none.

Do not change `a` or `b`. The program around your function reads the cases and prints the results.
