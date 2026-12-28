To find a good rate, a team makes one short test run. It starts with a tiny rate and makes the rate larger at every step by the **same factor**. The loss of every step is written down. At first nothing happens, then the loss falls, and in the end the rate is too large and the loss blows up. The good rate is where the loss falls fastest.

You get the record: `losses` with $n$ values, the first rate `lo` and the last rate `hi`. Read it in this way.

**1. The rates.** Step $0$ used `lo`, step $n-1$ used `hi`. Let $x_i$ be the logarithm to base 10 of the rate of step $i$.

**2. Smooth.** The losses are noisy. The smooth loss $s_i$ is a weighted mean of the losses of steps $0$ to $i$. The loss of step $j$ has the weight $\text{beta}^{\,i-j}$, and the sum of the weighted losses is divided by the **sum of these weights**. With $\text{beta} = 0$ it is the loss itself.

**3. Cut.** Go from step 1 on. The first step $i$ with $s_i > \text{factor} \cdot \min(s_0, \ldots, s_{i-1})$ is where the run broke. That step and all after it are thrown away. Let `kept` be the number of steps left ($n$ if the run never broke).

**4. Slopes.** For a kept step with a kept step on each side the slope is

$$d_i = \frac{s_{i+1} - s_{i-1}}{x_{i+1} - x_{i-1}}$$

**5. Choose.** The ends of the record are not trusted: only steps with $\text{skip} \le i \le \text{kept} - 1 - \text{skip}$ may be chosen (`skip` is at least 1). Take the step with the smallest slope. Slopes within $10^{-9}$ of the smallest count as equal to it, and then the smallest $i$ wins.

**Write `read_sweep(losses, lo, hi, beta, factor, skip)`.** `losses` is a 1-D float array. Return `(kept, i, x_i, d_i)` for the chosen step. If no step may be chosen, or the smallest slope is not below $-10^{-9}$, return `(kept, -1, 0.0, 0.0)`.
