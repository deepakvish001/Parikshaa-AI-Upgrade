Babu runs a village cinema with one old projector. For each of the next `n` evenings he knows the ticket money `pay[i]` that a show would bring.

The projector starts cold, at heat `0`. A **show** raises its heat by `1`. An evening **off** lowers its heat by `2`, but never below `0`. The heat must **never go above** `k`, or the projector burns.

**Choose which evenings get a show, so that the total ticket money is as large as possible. Print that total.**

Write the function `maxEarning(pay, k)` (in Python and C: `max_earning`) that returns it.
