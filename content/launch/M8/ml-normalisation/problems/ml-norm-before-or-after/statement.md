Run the same residual network two ways: normalising inside each branch ("before") or after each addition ("after").

For a row $x$ of $d$ numbers:

$$s(x) = \sqrt{\frac{1}{d} \sum_{j} x_j^2 + eps} \qquad \text{level}(x) = \frac{x}{s(x)}$$

There is no gain and the mean is not removed. Block $l$ has $A_l$ `(d, h)` and $B_l$ `(h, d)`, with branch

$$f_l(x) = \max(0,\ x A_l)\, B_l$$

**Before.** $x_0 = x$, and for $l = 1, \dots, L$:

$$x_l = x_{l-1} + f_l(\text{level}(x_{l-1}))$$

The answer is $\text{level}(x_L)$.

**After.** $x_0 = x$, and for $l = 1, \dots, L$:

$$x_l = \text{level}(x_{l-1} + f_l(x_{l-1}))$$

The answer is $x_L$.

**The share of the input.** Follow the straight road only, past all branches: the first $x$ arrives multiplied by $1 / s$ for every levelling **on the road** (only the last one in "before", one per block in "after"). The product is the share, one number per row.

**Write `run_both(x, first, second, eps)`.** `x` is `(n, d)`, `first` holds all $A_l$ `(L, d, h)`, `second` all $B_l$ `(L, h, d)`. Rows run on their own. Return: the "before" answer `(n, d)`, the "after" answer `(n, d)`, the "before" shares `(n)`, the "after" shares `(n)`. Do not change the inputs.
