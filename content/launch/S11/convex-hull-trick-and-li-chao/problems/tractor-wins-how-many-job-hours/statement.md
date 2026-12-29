`n` tractors are for hire. Tractor `i` charges a fee `fee[i]` and `rate[i]` rupees per hour, so a job of `h` hours costs `fee[i] + rate[i] * h`.

A job can be any whole number of hours from `1` to `H`. For each length the **cheapest** tractor is booked. If several are cheapest, the one with the **smaller hourly rate** gets it. If their rates are also equal, the one with the **smaller number** gets it.

**For every tractor, find how many of the `H` job lengths it gets.** A tractor may get none.

Write the function `hoursWon(n, H, fee, rate)` (in Python and C: `hours_won`) that returns these `n` counts.
