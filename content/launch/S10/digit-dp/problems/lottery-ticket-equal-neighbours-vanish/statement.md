Count the numbers from `lo` to `hi` whose digits can all be erased in pairs.

- While a number has **two equal digits next to each other**, those two are erased and the two sides join.
- `233211` goes `233211 → 2211 → 11 → (nothing)`.
- A number **vanishes** if all its digits can be erased this way. Numbers have no leading zeros.

**Count the vanishing numbers from `lo` to `hi`**, modulo `1000000007`.

The numbers can be very long, so they are given as strings. Write the function `countVanishing(lo, hi)` (in Python and C: `count_vanishing`) that returns the count.
