Tractor `i` costs `fee[i] + rate[i] * h` rupees for a job of `h` hours. Jobs last a whole number of hours from `1` to `H`.

A tractor **wins** `h` hours if no other tractor is cheaper for that job (a tie also wins). Each owner asks: if **only I** lower my hourly rate by a whole number `d`, what is the smallest `d` with which I win **at least one** job length?

The fee stays. The new rate may become `0` but not negative.

**For each tractor, find the smallest such `d`.** It is `0` if it wins already, and `-1` if even a rate of `0` does not help.

Write the function `rateCuts(n, H, fee, rate)` (in Python and C: `rate_cuts`) that returns the `n` values.
