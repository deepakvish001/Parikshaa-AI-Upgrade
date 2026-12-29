You are given daily distances `a[1], ..., a[n]`. For a **stretch** of consecutive days `l..r` (`l ≤ r`):

**grit(l..r) = (the smallest distance in the stretch) · (the total distance of the stretch)**

**Print the sum of grit(l..r) over all stretches, modulo `1000000007`.**

Write the function `totalGrit(a)` (in Python and C: `total_grit`) that returns this number. A stretch can be one day. If two days share the smallest distance, the stretch still has one grit score. There are about `5 · 10^9` stretches for `10^5` days, so adding them one by one is too slow: count each day's share with a stack and prefix sums.
