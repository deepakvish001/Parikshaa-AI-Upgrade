You are given daily footfall `f[1], ..., f[n]`. A **stretch** is consecutive days `l..r` (`l ≤ r`), and its **peak** is the largest footfall in it. It is **steady** if its peak lies inside the band `lo..hi`: `lo ≤ peak ≤ hi`.

**Print the number of steady stretches, and the sum of their peaks.**

Write the function `steadyStretches(f, lo, hi)` (in Python and C: `steady_stretches`) that returns both. A stretch can be one day. If several days share the peak, the stretch is still counted once and its peak added once. Looking at all `5 · 10^9` stretches of `10^5` days is too slow: count each day's share with a stack. Both answers can pass `2^31`, so use 64-bit integers.
