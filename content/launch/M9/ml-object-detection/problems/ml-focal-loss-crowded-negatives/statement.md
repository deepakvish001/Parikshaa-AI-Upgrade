A traffic camera's detector looks at thousands of anchors in one photo. A few hold a car; almost all hold empty road, and most of those are already easy. Each easy one costs little, but together they can drown the cars. The focal loss turns the easy ones down.

`logits` has shape `(A, C)`: one raw score for each of `A` anchors and `C` classes. `targets` has the same shape, and each entry is `1` (yes), `0` (no) or `-1` (**ignore**: the entry counts nowhere).

For an entry with logit $z$ let $p = \frac{1}{1 + \exp(-z)}$. Let $p_t$ be the probability given to the right answer, and $\alpha_t$ its weight:

- target 1: $p_t = p$ and $\alpha_t = \text{alpha}$
- target 0: $p_t = 1 - p$ and $\alpha_t = 1 - \text{alpha}$

$$\text{focal} = -\alpha_t \cdot (1 - p_t)^{\text{gamma}} \cdot \log(p_t) \qquad \text{plain} = -\log(p_t)$$

The logarithm is the natural one, a logit of 0 means $p = 0.5$ exactly, and $x^0 = 1$ for every $x$.

**Write `focal_report(logits, targets, alpha, gamma, easy)`** that returns three numbers:

1. `loss`: the sum of `focal` over all entries that are not ignored, divided by the number of entries with target 1. When there are none, divide by 1.
2. `focal_share`: the part of the focal sum that comes from **easy negatives**, the entries with target 0 and $p < \text{easy}$.
3. `plain_share`: the same part for the sum of `plain`.

A share is a number from 0 to 1. When the sum below it is smaller than `1e-12`, the share is 0.

Logits go from -1000 to 1000, and the loss must stay right there: a car with logit -1000 has a plain loss of 1000. Do not change the inputs.
