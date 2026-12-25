The road to a mountain village must be repaired, and it needs **at least `W` tonnes** of gravel. There are `n` quarries nearby.

From quarry `i` you may order nothing. If you order from it, the order must be a whole number of tonnes `x` with `lo[i] ≤ x ≤ hi[i]`, and it costs `fee[i] + rate[i] · x` rupees. The fee is paid once, for sending the truck. You can order from each quarry at most once.

Buying more than `W` tonnes is allowed. Sometimes it is even the only way.

**Find the smallest total cost of getting at least `W` tonnes.** If all the quarries together cannot supply that much, print `-1`.

Write the function `cheapestGravel(n, W, lo, hi, fee, rate)` (in Python and C: `cheapest_gravel`).
