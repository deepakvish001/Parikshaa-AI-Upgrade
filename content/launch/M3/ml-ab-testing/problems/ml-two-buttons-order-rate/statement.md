A food app shows an orange "Order" button to one group of people and a green one to another group. In group A, `orders_a` of `shown_a` people ordered; in group B, `orders_b` of `shown_b`. The two shares, $\hat{p}_A$ and $\hat{p}_B$, are almost never equal. Is the gap more than luck?

**Suppose the colour changes nothing.** Then both groups have one common order rate, and the best guess for it uses all people together:

$$\hat{p} = \frac{\text{orders}_A + \text{orders}_B}{\text{shown}_A + \text{shown}_B}$$

Under this supposition the gap between the two shares moves by luck with the standard error

$$se = \sqrt{\hat{p}\,(1 - \hat{p}) \left( \frac{1}{\text{shown}_A} + \frac{1}{\text{shown}_B} \right)}$$

and we measure the gap in these steps: $z = (\hat{p}_B - \hat{p}_A) / se$. The p-value is the chance that a standard normal number $Z$ (the bell curve with mean 0 and standard deviation 1) is at least this far from 0 on either side, $P(|Z| \ge |z|)$. For $a \ge 0$, `math.erfc(a / math.sqrt(2))` gives $P(|Z| \ge a)$.

**Write `compare_rates(orders_a, shown_a, orders_b, shown_b)`.** All four are whole numbers. Return `z` and the p-value. `z` is positive when B has the higher share. If nobody ordered in both groups, or everybody did, `se` is 0 and there is no gap at all: return `0` and `1`.

The program around your function reads the cases and prints the results.
