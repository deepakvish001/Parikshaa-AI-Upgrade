A cardamom market has `n` stalls in a row. On a market day, stall `i` shows one lot, and its quality is a whole number from `lo_i` to `hi_i`. So one **market day** is a row of `n` qualities, one for each stall, and two days are different when the quality of at least one stall differs.

Farida visits every day with the same rule: she never buys from two stalls that stand next to each other. She sees all the qualities first, and then she chooses the stalls so that the sum of the qualities she buys is as large as possible. This largest sum is the **score** of the day.

**Find the sum of the scores over all possible market days**, modulo `1000000007`.

Write the function `totalBest(n, lo, hi)` (in Python and C: `total_best`) that returns this number.
