**Find the latest minute at which you can leave village `1` and still reach village `n` at time `T` or earlier.** You cannot leave before minute `0`. If it is not possible, the answer is `-1`.

The roads can be walked in both directions, and each one has a gate rule:

- Road `i` joins villages `u` and `v`, takes `len` minutes, and is open from minute `open` to minute `close`.
- You may **enter** it at a minute `s` only if `s ≥ open` and `s + len ≤ close`: the whole walk on it must lie inside the open time.
- You may wait in any village as long as you like.

Write the function `latestStart(n, deadline, roads)` (in Python and C: `latest_start`) that returns this minute.
