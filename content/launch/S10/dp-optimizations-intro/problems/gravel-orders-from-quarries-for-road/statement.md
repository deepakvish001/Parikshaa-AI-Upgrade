Buy at least `W` tonnes of gravel from `n` quarries at the smallest cost.

- From quarry `i` you may order nothing.
- If you order, it is a whole number of tonnes `x` with `lo[i] ≤ x ≤ hi[i]`, and costs `fee[i] + rate[i] · x` rupees. The fee is paid once.
- Each quarry can be ordered from at most once.
- Buying more than `W` is allowed, and sometimes it is the only way.

**Find the smallest total cost of getting at least `W` tonnes.** If all quarries together cannot supply that much, print `-1`.

Write the function `cheapestGravel(n, W, lo, hi, fee, rate)` (in Python and C: `cheapest_gravel`).
