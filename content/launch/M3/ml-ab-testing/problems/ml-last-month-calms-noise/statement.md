A food app gave a new page to some customers by a random draw. Now it compares what they spent this month. Customers differ a lot from each other, so the result is noisy. But the app also knows `K` numbers about every customer from **before** the draw, such as last month's spending. The new page cannot have changed those.

Let $y$ be this month's spending and $x_1, \dots, x_K$ the old numbers. The **calmed** value of a customer is

$$c = y - \theta_1 (x_1 - \bar{x}_1) - \dots - \theta_K (x_K - \bar{x}_K)$$

where $\bar{x}_k$ is the mean of $x_k$ over **all** customers. The weights $\theta$ are the same for both groups. They are chosen so that the calmed values lie as close as possible to the mean of **their own group**: the sum of the squares of these distances, over all customers, is as small as it can be. An old number that does not vary inside either group gets weight 0.

**Write `calmer_gap(before, now, new_page)`.** `before` has shape `(n, K)`, `now` has shape `(n,)`, and `new_page` holds 0 and 1 with shape `(n,)`. Return three numbers:

1. the **gap**: mean of $c$ with the new page minus mean of $c$ with the old page,
2. its **standard error** $\sqrt{\frac{s_{new}^2}{n_{new}} + \frac{s_{old}^2}{n_{old}}}$, where $s^2$ is the sample variance of $c$ inside a group, with $n - 1$ in the denominator,
3. the **cut**: 1 minus the square of this standard error divided by the square of the standard error that $y$ itself gives. If $y$ itself gives 0, the cut is 0.

Do not change the inputs.
