**Write `over_sheet(a, b, p)`.** `a` and `b` are non-empty 1-D arrays of dtype `int64`: the runs ball by ball of two teams. An over is 6 balls. Return a tuple `(sheet, first, rest)`:

- `sheet`: a 2-D array of shape `(overs, 2)`; row `i` holds the runs of team A and team B in over `i + 1`;
- `first`: a 1-D array of 2 numbers, the runs of A and B in the first `p` overs (all overs if there are fewer than `p`);
- `rest`: the same for all later overs, `0 0` if there are none.

The sheet goes up to the last over that **either** team started. An innings may stop mid-over and the two may have different lengths; balls never bowled count as 0 runs.

Do not change `a` or `b`. The program around your function reads the cases and prints the results.
