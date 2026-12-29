Find the largest total of a stretch of days in a row, with one day allowed to be shut.

- There are `n` days. A positive number is a profit, a negative one a loss.
- The stretch has at least one day.
- Inside it, **at most one** day may be marked "stall shut": its number is not counted, but a fee of `f` is paid.
- At least one day of the stretch must stay open.

**Return the largest total of such a stretch.**

Write the function `bestRun(days, f)` (in Python and C: `best_run`) that returns it.
