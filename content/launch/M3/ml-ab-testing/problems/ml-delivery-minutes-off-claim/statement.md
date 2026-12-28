A food app promises that a delivery takes `claim` minutes on average. You time `n` deliveries and their mean is not exactly `claim`. Is the promise wrong, or was it only luck?

From long experience the app knows how much one delivery time varies: its standard deviation is `sigma` minutes. **Suppose the promise is true.** Then the mean of `n` separate deliveries is spread around `claim` with a standard deviation of only $\sigma / \sqrt{n}$. So first count how many of these steps your mean $\bar{x}$ is away from the claim:

$$z = \frac{\bar{x} - \text{claim}}{\sigma / \sqrt{n}}$$

Then ask: **if the promise were true, how often would luck alone give a mean at least this far away, on either side?** That chance is the **p-value**. A small p-value says "luck would rarely do this". Take $Z$ as a standard normal number (the bell curve with mean 0 and standard deviation 1):

$$p = P(|Z| \ge |z|)$$

Python has the bell's tail ready: for $a \ge 0$, `math.erfc(a / math.sqrt(2))` is $P(|Z| \ge a)$, with both sides already counted.

**Write `off_claim(minutes, claim, sigma)`.** `minutes` is a 1-D float array. Return `z` and `p`. `z` keeps its sign: it is negative when the deliveries were faster than the claim.

The program around your function reads the cases and prints the results.
