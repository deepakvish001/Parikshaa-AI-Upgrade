Test whether the order rates of two button colours differ.

In group A `orders_a` of `shown_a` ordered; in group B `orders_b` of `shown_b`. Assuming the colour changes nothing, the pooled rate is

$$\hat{p} = \frac{\text{orders}_A + \text{orders}_B}{\text{shown}_A + \text{shown}_B}$$

and the standard error of the gap $\hat{p}_B - \hat{p}_A$ is

$$se = \sqrt{\hat{p}\,(1 - \hat{p}) \left( \frac{1}{\text{shown}_A} + \frac{1}{\text{shown}_B} \right)}$$

Then $z = (\hat{p}_B - \hat{p}_A) / se$. The p-value is $P(|Z| \ge |z|)$ for standard normal $Z$ (mean 0, sd 1). For $a \ge 0$, `math.erfc(a / math.sqrt(2))` gives $P(|Z| \ge a)$.

**Write `compare_rates(orders_a, shown_a, orders_b, shown_b)`.** All four are whole numbers.

**Return `z` and the p-value.** `z` is positive when B is higher. If nobody ordered in both groups, or everybody did, `se` is 0: return `0` and `1`. The surrounding program reads the cases and prints the results.
