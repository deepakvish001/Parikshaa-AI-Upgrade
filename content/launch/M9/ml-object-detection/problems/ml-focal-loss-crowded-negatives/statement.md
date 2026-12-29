Compute the focal loss of a detector, and how much easy negatives add to it compared with plain cross-entropy.

`logits` and `targets` are `(A, C)`. A target is `1` (yes), `0` (no) or `-1` (**ignore**, counts nowhere).

For logit $z$, $p = \frac{1}{1 + \exp(-z)}$. $p_t$ is the probability given to the right answer, $\alpha_t$ its weight:

- target 1: $p_t = p$, $\alpha_t = \text{alpha}$
- target 0: $p_t = 1 - p$, $\alpha_t = 1 - \text{alpha}$

$$\text{focal} = -\alpha_t \cdot (1 - p_t)^{\text{gamma}} \cdot \log(p_t) \qquad \text{plain} = -\log(p_t)$$

Natural log; logit 0 means $p = 0.5$ exactly; $x^0 = 1$ for every $x$.

**Write `focal_report(logits, targets, alpha, gamma, easy)`** returning:

1. `loss`: sum of `focal` over non-ignored entries, divided by the number of target-1 entries (by 1 if none).
2. `focal_share`: the part of the focal sum from **easy negatives** (target 0 and $p < \text{easy}$).
3. `plain_share`: the same part for the sum of `plain`.

A share is from 0 to 1; when its total is below `1e-12` the share is 0.

Logits go from -1000 to 1000, and the loss must stay right: logit -1000 on a car has plain loss 1000. Do not change the inputs.
