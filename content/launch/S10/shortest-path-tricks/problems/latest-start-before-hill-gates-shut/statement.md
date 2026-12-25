Meera lives in village `1`. Her exam centre is in village `n`, and she must be there at time `T` or earlier. The hill roads can be walked in both directions, and each one has a forest gate rule.

Road `i` joins villages `u` and `v`, takes `len` minutes, and is open from minute `open` to minute `close`. She may **enter** it at any minute `s` only if `s ≥ open` and `s + len ≤ close`: the whole walk on it must lie inside the open time. She may wait in any village as long as she likes.

**Find the latest minute at which she can leave village 1 and still reach village n in time.** She cannot leave before minute `0`. If it is not possible, the answer is `-1`.

Write the function `latestStart(n, deadline, roads)` (in Python and C: `latest_start`) that returns this minute.
