Return the plain and the Wilson confidence interval for each clinic's share of recoveries.

`k` of `n` patients got well, $\hat{p} = k / n$. `z` is the width number (1.96 for 95 percent).

**Plain range**, clipped to 0 to 1:

$$\hat{p} \pm z \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

(With 3 of 3 it says "from 1 to 1".)

**Honest range:** every $p$ from 0 to 1 with

$$|\hat{p} - p| \le z \sqrt{\frac{p(1 - p)}{n}}$$

These form one unbroken range.

**Write `two_ranges(k, n, z)`.** `k`, `n` are 1-D integer arrays of equal length, one per clinic; `z` is one number.

**Return four float arrays:** plain low and high, then honest low and high. Where `n` is 0, both ranges are 0 to 1. Do not change the inputs.
