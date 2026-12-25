`n` oases are joined by `m` tracks. A salt caravan can walk a track in both directions, and every track takes exactly one day. The wind is strong: once the caravan has walked a track, sand covers it, so **a track can be used at most once in a trip**. An oasis can be visited as often as the caravan likes, the start and the goal too.

Some markets open only on even days, others only on odd days. So take two different oases `u` and `v`. The pair is **flexible** if the caravan can go from `u` to `v` in a trip with an odd number of days, and can also choose a trip from `u` to `v` with an even number of days. The two trips are separate plans, each starting with all tracks free.

**Count the flexible pairs.** `u` and `v` as well as `v` and `u` are the same pair.

Two oases can be joined by more than one track. No track joins an oasis to itself. It may be impossible to get from some oases to others.

Write the function `flexiblePairs(n, m, x, y)` (in Python and C: `flexible_pairs`) that returns this count.
