Gupta ji runs a mithai shop near the Lucknow railway station. For `n` days in a row he wrote down the footfall, the number of customers who came in: `f[1], ..., f[n]`.

He looks at **stretches**: blocks of consecutive days `l..r` with `l ≤ r`. The **peak** of a stretch is the largest footfall among its days. Gupta ji calls a stretch **steady** if its peak lies inside the band `lo..hi`: `lo ≤ peak ≤ hi`. A peak below `lo` means a slow week; a peak above `hi` means the counter was overloaded at least once.

**Print the number of steady stretches, and the sum of their peaks.**

Write the function `steadyStretches(f, lo, hi)` (in Python and C: `steady_stretches`) that returns both numbers. A stretch can be a single day. If several days of a stretch share its peak footfall, the stretch is still counted once and its peak is added once. Looking at all `5 · 10^9` stretches of `10^5` days is too slow; count each day's share with a stack. Both answers can pass `2^31`, so use 64-bit integers.
