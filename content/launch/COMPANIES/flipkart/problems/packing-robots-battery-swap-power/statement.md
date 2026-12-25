A warehouse must pack `m` parcels for a sale. It has `n` packing robots. Robot `i` needs `a[i]` minutes for one parcel. After every `k[i]` parcels it stops for `r[i]` minutes to change its battery, and then goes on.

The power line can run at most `s` robots. You choose them once, at minute `0`, and you cannot swap a robot in later. All chosen robots start at minute `0` and work at the same time. A parcel counts only when one robot has fully packed it.

**Find the smallest number of minutes after which at least `m` parcels are packed.**

Write the function `fastestFinish(n, s, m, a, k, r)` (in Python and C: `fastest_finish`) that returns this number.
