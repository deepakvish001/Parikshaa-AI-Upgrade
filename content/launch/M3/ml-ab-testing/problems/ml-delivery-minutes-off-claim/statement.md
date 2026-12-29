Test whether the mean of the measured delivery times differs from the claim.

An app claims a delivery takes `claim` minutes on average. You time `n` deliveries, and the standard deviation of one delivery is known to be `sigma`. If the claim is true, the mean $\bar{x}$ is spread around `claim` with standard deviation $\sigma / \sqrt{n}$. So

$$z = \frac{\bar{x} - \text{claim}}{\sigma / \sqrt{n}}$$

The **p-value** is the chance, under the claim, of a mean at least this far away on either side. With $Z$ standard normal (mean 0, sd 1):

$$p = P(|Z| \ge |z|)$$

For $a \ge 0$, `math.erfc(a / math.sqrt(2))` gives $P(|Z| \ge a)$, both sides counted.

**Write `off_claim(minutes, claim, sigma)`.** `minutes` is a 1-D float array.

**Return `z` and `p`.** `z` keeps its sign: negative when deliveries were faster than claimed. The surrounding program reads the cases and prints the results.
