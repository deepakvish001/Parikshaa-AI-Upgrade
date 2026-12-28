A clinic treats `n` patients and `k` of them get well in a week. The seen share is $\hat{p} = k / n$. The doctor wants a range for the true share $p$, for a given width number `z` (1.96 for the usual 95 percent).

The **plain range** puts the seen share into the error formula and cuts the result to stay between 0 and 1:

$$\hat{p} \pm z \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}$$

With 3 well out of 3 it says "from 1 to 1", as if the doctor were sure. The **honest range** asks each possible $p$ about its own error. It holds every $p$ from 0 to 1 with

$$|\hat{p} - p| \le z \sqrt{\frac{p(1 - p)}{n}}$$

These $p$ always form one unbroken range.

**Write `two_ranges(k, n, z)`.** `k` and `n` are 1-D integer arrays of the same length, one entry a clinic; `z` is one number for all. Return four float arrays of that length: the low and high ends of the plain range, then the low and high ends of the honest range. Where `n` is 0 nothing is known: both ranges are 0 to 1. Do not change the inputs.
