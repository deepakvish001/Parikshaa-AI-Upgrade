**Count the pairs of oases `u` ≠ `v` with a trip of odd length and also a trip of even length.** `n` oases are joined by `m` tracks. A track is walked in either direction and takes exactly one day. **A track can be used at most once in a trip.** Oases, including start and goal, may be visited any number of times.

A pair is **flexible** if there is a trip from `u` to `v` with an odd number of days, and another with an even number. The two trips are separate plans, each with all tracks free. `(u, v)` and `(v, u)` are one pair.

Two oases may have several tracks. No track joins an oasis to itself. Some oases may be unreachable from others.

Write `flexiblePairs(n, m, x, y)` (in Python and C: `flexible_pairs`) that returns this count.
