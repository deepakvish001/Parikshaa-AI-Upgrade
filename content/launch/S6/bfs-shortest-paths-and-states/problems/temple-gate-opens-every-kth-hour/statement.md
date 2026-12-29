**Find the earliest hour at which you can be on island `n` while the temple gate is open.** If this can never happen, the answer is `-1`.

- There are `n` islands and `m` two-way ferry routes. You start on island `1` at hour `0`.
- Every ride takes exactly 1 hour, and **every hour you must board a ferry**, until you choose to finish.
- You may use islands and routes many times, and may go straight back the way you came.
- The gate opens only at hours that are multiples of `k`: `0, k, 2k, ...`.
- Passing through island `n` at other hours is allowed.

Write `earliestHour(n, routes, k)` (in Python and C: `earliest_hour`) that returns the hour.
