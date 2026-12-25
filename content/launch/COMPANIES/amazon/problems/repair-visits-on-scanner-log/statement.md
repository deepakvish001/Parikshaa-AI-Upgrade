A parcel scanner writes one character for every parcel: `0` if the scan worked and `1` if it failed. You want to study one **stretch** of the log (parcels next to each other).

To clean a stretch, a mechanic makes repair visits. One visit fixes at most `m` failed scans, and they must be **next to each other inside the stretch**, with no `0` between them. So a run of `len` failures inside the stretch needs `len / m` visits, rounded up. Failures outside the stretch do not matter.

**Find the length of the longest stretch that needs at most `k` visits.**

Write the function `longestStretch(log, m, k)` (in Python and C: `longest_stretch`).
