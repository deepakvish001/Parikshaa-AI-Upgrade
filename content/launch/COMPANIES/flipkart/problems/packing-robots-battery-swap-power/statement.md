You must pack `m` parcels with `n` robots. **Find the smallest number of minutes after which at least `m` parcels are packed.**

- Robot `i` needs `a[i]` minutes for one parcel.
- After every `k[i]` parcels it stops for `r[i]` minutes to change its battery, then goes on.
- The power line can run at most `s` robots. You choose them once, at minute `0`; no robot can be swapped in later.
- All chosen robots start at minute `0` and work at the same time.
- A parcel counts only when one robot has fully packed it.

Write the function `fastestFinish(n, s, m, a, k, r)` (in Python and C: `fastest_finish`) that returns this number.
