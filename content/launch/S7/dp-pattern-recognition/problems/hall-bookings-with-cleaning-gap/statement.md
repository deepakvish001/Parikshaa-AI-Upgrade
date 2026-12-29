Accept bookings for one stage so that the total fee is largest, leaving cleaning time between shows.

There are `n` requests. Request `i` wants the stage from minute `start[i]` to minute `end[i]` and pays `fee[i]`. A request is accepted fully or refused.

After one show ends, the stage needs `g` minutes of cleaning. So the next show can start at minute `end + g` or later. No cleaning is needed before the first show.

**Return the largest total fee.**

Write the function `bestFees(shows, g)` (in Python and C: `best_fees`) that returns it. Each show is `start, end, fee`.
