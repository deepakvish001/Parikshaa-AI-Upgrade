Adjust this month's spending with pre-experiment numbers and report the gap, its standard error and the variance cut.

$y$ is this month's spending; $x_1, \dots, x_K$ are numbers from before the random draw. The **calmed** value is

$$c = y - \theta_1 (x_1 - \bar{x}_1) - \dots - \theta_K (x_K - \bar{x}_K)$$

with $\bar{x}_k$ the mean over **all** customers. The same $\theta$ for both groups, chosen so that the calmed values are as close as possible to their **own group's** mean: the sum of squared distances over all customers is smallest. A number that does not vary inside either group gets weight 0.

**Write `calmer_gap(before, now, new_page)`.** `before` `(n, K)`, `now` `(n,)`, `new_page` 0/1 of shape `(n,)`.

**Return three numbers:**

1. the **gap**: mean $c$ with the new page minus with the old;
2. its **standard error** $\sqrt{\frac{s_{new}^2}{n_{new}} + \frac{s_{old}^2}{n_{old}}}$, $s^2$ the sample variance (denominator $n - 1$) of $c$ in a group;
3. the **cut**: 1 minus (this SE / the SE from $y$)². If the SE from $y$ is 0, the cut is 0.

Do not change the inputs.
