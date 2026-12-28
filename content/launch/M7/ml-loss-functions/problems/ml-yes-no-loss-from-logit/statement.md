Before the kiln is lit, a model looks at each pot and says whether it will crack. Its raw output is a number $z$, called a **logit**: far above 0 means "yes, surely", far below 0 means "no, surely". The chance of a crack is

$$p = \frac{1}{1 + \exp(-z)}$$

The label $y$ is 1 for a pot that cracked and 0 for one that did not. The loss is the surprise: minus the natural log of the chance that the model gave to what really happened. Cracked pots are rare, so their loss is multiplied by a weight $c$:

$$\text{loss} = -c \cdot y \cdot \log(p) - (1 - y) \cdot \log(1 - p)$$

**Write `yes_no_bill(logit, label, yes_weight)`.** `logit` and `label` are float arrays of shape `(n,)`, `yes_weight` is the number $c$. Return the array of the `n` losses, and their mean. The mean divides by `n`, not by weights.

Logits go up to 1000 in size. There `exp` can overflow and `p` can round to exactly 0 or 1, although the true loss is an ordinary number: for $z = -1000$ and $y = 1$ it is $1000 \cdot c$. Your answer must be right there too. Do not change the inputs.

The program around your function reads the cases and prints the results.
