Find the longest stretch of a scan log that can be cleaned in at most `k` repair visits. The log has one character for every parcel: `0` if the scan worked and `1` if it failed. A **stretch** is parcels next to each other.

One visit fixes at most `m` failed scans, and they must be **next to each other inside the stretch**, with no `0` between them. So a run of `len` failures inside the stretch needs `len / m` visits, rounded up. Failures outside the stretch do not matter.

**Find the length of the longest stretch that needs at most `k` visits.**

Write the function `longestStretch(log, m, k)` (in Python and C: `longest_stretch`).
