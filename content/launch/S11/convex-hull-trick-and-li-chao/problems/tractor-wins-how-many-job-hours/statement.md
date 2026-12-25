It is harvest time and `n` tractor owners have put up their rate cards. Tractor `i` charges a call-out fee `fee[i]` and then `rate[i]` rupees for every hour, so a job of `h` hours costs `fee[i] + rate[i] * h`.

The co-operative knows that a job can be any whole number of hours from `1` to `H`. For each length it books the **cheapest** tractor. If several tractors are cheapest, the one with the **smaller hourly rate** gets the job. If their rates are also equal, the one with the **smaller number** gets it.

**For every tractor, find how many of the `H` job lengths it gets.** A tractor may get none.

Write the function `hoursWon(n, H, fee, rate)` (in Python and C: `hours_won`) that returns these `n` counts.
