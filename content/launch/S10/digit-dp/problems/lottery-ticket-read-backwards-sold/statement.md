Count the numbers from `lo` to `hi` whose reverse is also between `lo` and `hi`.

- Every number has exactly `w` digits, so leading zeros are part of it.
- All tickets from `lo` to `hi` are sold.
- Read backwards, `0473` is `3740`.
- A ticket is **safe** if it is sold and the number read backwards is also sold. The two may be equal.

**Count the safe tickets**, modulo `1000000007`.

Write the function `countBothWays(lo, hi)` (in Python and C: `count_both_ways`). Both arguments are strings of `w` digits.
