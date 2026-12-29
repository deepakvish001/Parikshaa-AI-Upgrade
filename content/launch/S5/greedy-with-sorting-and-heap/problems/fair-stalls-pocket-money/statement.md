Choose the most stalls to stop at, in row order, so that your money never drops below 0.

You start with `m` rupees. The `n` stalls come in order, and you only walk forward. Stopping at stall `i` changes your money by `a[i]`: negative is a purchase, positive a prize, and `a[i] = 0` is just a stamp. You may walk past any stall. After every stop your money must be **at least 0**.

There are `t` fetes. **For each, print the largest number of stalls you can stop at.**

Write `mostStops(money, gains)` (in Python and C: `most_stops`). A fete has up to `10^5` stalls, so trying every set is far too slow.
