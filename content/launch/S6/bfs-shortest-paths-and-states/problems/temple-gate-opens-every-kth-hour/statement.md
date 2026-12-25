There are `n` islands and `m` two-way ferry routes. You start on island `1` at hour `0`. Every ferry ride takes exactly 1 hour. The ferry crew does not let you stay: **every hour you must board a ferry**, until you choose to finish. You may visit islands and use routes many times, and you may go straight back the way you came.

The temple is on island `n`. Its gate opens only at hours that are multiples of `k`: `0, k, 2k, ...`. **Find the earliest hour at which you can be on island `n` while the gate is open.** Passing through island `n` at other hours is allowed. If this can never happen, the answer is `-1`.

Write the function `earliestHour(n, routes, k)` (in Python and C: `earliest_hour`) that returns the hour.
