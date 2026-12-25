`n` tractors are for hire. Tractor `i` costs `fee[i] + rate[i] * h` rupees for a job of `h` hours. Jobs in this village last a whole number of hours from `1` to `H`.

A tractor **wins** `h` hours if no other tractor is cheaper for that job (a tie also counts as winning). Some owners never win. Each owner asks: "If **only I** lower my hourly rate by a whole number of rupees `d`, and nobody else changes, what is the smallest `d` with which I win **at least one** job length?"

The fee stays as it is. The new rate may become `0` but not negative.

**For each tractor, find the smallest such `d`.** It is `0` if it wins already, and `-1` if even a rate of `0` does not help.

Write the function `rateCuts(n, H, fee, rate)` (in Python and C: `rate_cuts`) that returns the `n` values.
