**Find the sum of the scores over all possible market days**, modulo `1000000007`.

- There are `n` stalls in a row. Stall `i` has a quality that is a whole number from `lo_i` to `hi_i`.
- One **market day** is a row of `n` qualities, one for each stall. Two days are different when the quality of at least one stall differs.
- The **score** of a day is the largest sum of qualities Farida can get by choosing stalls, never two stalls that stand next to each other.

Write the function `totalBest(n, lo, hi)` (in Python and C: `total_best`) that returns this number.
