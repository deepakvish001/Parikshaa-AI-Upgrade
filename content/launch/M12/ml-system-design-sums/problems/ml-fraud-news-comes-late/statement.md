Frauds are reported days after the ride, so recent days look clean. Find the most likely true fraud rate from what is reported so far.

**Write `true_fraud_rate(curve, rides, age, seen)`.** All four are 1-D integer arrays.

- `curve[d]`: in old, finished data, the number of frauds reported exactly `d` days after the ride. Every fraud is reported within the curve's length. The same delays hold now.
- For each recent day $i$: `rides[i]`, its `age[i]` in days (0 is today) and `seen[i]`, its frauds reported so far. A report with delay `d` is known when `d` is **at most** the age.

Let $p$ be the true frauds per **1000** rides, the same for all recent days, and $w_i$ the share of a day's frauds known by now. `seen[i]` is Poisson with mean

$$\mu_i = p \cdot \frac{\text{rides}_i}{1000} \cdot w_i, \qquad P(k) = \frac{\exp(-\mu_i)\, \mu_i^{k}}{k!}$$

Days are independent. $L(p)$ is the natural log of the chance of all counts together.

**Return three numbers:**

- `rate`: the $p \ge 0$ that makes $L(p)$ largest;
- `spread`: $1 / \sqrt{-L''(p)}$ at that `rate` ($L''$ is the second derivative); `0` when `rate` is 0;
- `waiting`: how many frauds of these days are still to be reported, on average, if $p$ is `rate`.

If no report could have come yet (every mean is 0 for any $p$), return three zeros.
