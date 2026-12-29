From a test run whose rate grows by the **same factor** each step, pick the rate where the loss falls fastest.

`losses` has $n$ values; the first rate was `lo`, the last `hi`.

**1. Rates.** Step $0$ used `lo`, step $n-1$ used `hi`. Let $x_i$ be the base 10 logarithm of step $i$'s rate.

**2. Smooth.** $s_i$ is a weighted mean of the losses of steps $0$ to $i$. Step $j$ has weight $\text{beta}^{\,i-j}$, and the weighted sum is divided by the **sum of these weights**. With $\text{beta} = 0$ it is the loss itself.

**3. Cut.** From step 1 on, the first step $i$ with $s_i > \text{factor} \cdot \min(s_0, \ldots, s_{i-1})$ is where the run broke. It and all later steps are dropped. `kept` is the number of steps left ($n$ if it never broke).

**4. Slopes.** For a kept step with a kept step on each side:

$$d_i = \frac{s_{i+1} - s_{i-1}}{x_{i+1} - x_{i-1}}$$

**5. Choose.** Only steps with $\text{skip} \le i \le \text{kept} - 1 - \text{skip}$ may be chosen (`skip` is at least 1). Take the smallest slope. Slopes within $10^{-9}$ of the smallest count as equal; then the smallest $i$ wins.

**Write `read_sweep(losses, lo, hi, beta, factor, skip)`.** `losses` is a 1-D float array. Return `(kept, i, x_i, d_i)`. If no step may be chosen, or the smallest slope is not below $-10^{-9}$, return `(kept, -1, 0.0, 0.0)`.
