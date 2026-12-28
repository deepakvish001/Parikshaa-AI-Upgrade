A cab app hears about a fraud ride only when the bank complains, often days later. So the last few days always look clean. You must find the true rate from what is known today.

`curve` comes from old rides whose story is finished: `curve[d]` is the number of frauds that were reported exactly `d` days after the ride. Every fraud is reported within the length of the curve. The same delays hold now.

For each recent day $i$ you know `rides[i]`, its `age[i]` in days (0 is today) and `seen[i]`, the frauds of that day reported so far. A report with delay `d` is known when `d` is **at most** the age.

Let $p$ be the true number of frauds per **1000** rides, the same for all recent days. With $w_i$ the share of a day's frauds that should be known by now, `seen[i]` is a random count with mean

$$\mu_i = p \cdot \frac{\text{rides}_i}{1000} \cdot w_i, \qquad P(k) = \frac{\exp(-\mu_i)\, \mu_i^{k}}{k!}$$

and the days do not depend on each other. Let $L(p)$ be the natural log of the chance of all the counts together.

**Work it out on paper, then write `true_fraud_rate(curve, rides, age, seen)`.** Return three numbers:

- `rate`: the $p \ge 0$ that makes $L(p)$ largest;
- `spread`: $1 / \sqrt{-L''(p)}$ at that `rate`, where $L''$ is the second derivative; `0` when `rate` is 0;
- `waiting`: how many frauds of these days are still to be reported, on average, if $p$ is `rate`.

If no report could have come yet (every mean is 0 whatever $p$ is), return three zeros. All four arguments are 1-D integer arrays.
