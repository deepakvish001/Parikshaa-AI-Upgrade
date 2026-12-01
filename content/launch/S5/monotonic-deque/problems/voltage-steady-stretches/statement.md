The warden of Shivaji Hostel in Pune has put a logger on the main power line. It writes down the supply voltage once a minute: `v[1], v[2], ..., v[n]` volts.

The new computer lab may only run while the supply is calm. The warden calls a stretch of consecutive readings `l..r` (with `l ≤ r`) **steady** if its highest and its lowest reading differ by at most `d` volts:

`max(v[l..r]) − min(v[l..r]) ≤ d`

A single reading is always a steady stretch.

**Print how many steady stretches there are.** Two stretches are different if they start or end at a different minute, even when their readings look the same.

Write the function `countSteady(v, d)` (in Python and C: `count_steady`) that returns this count. With `10^5` readings there are about `5 · 10^9` stretches, so the count needs a 64-bit integer, and checking the stretches one by one is too slow.
