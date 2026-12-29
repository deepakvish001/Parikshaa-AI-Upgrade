A diffusion sampler goes from day `T` back to day 0 in **exactly `K` jumps**. Choose the days to stop at so the total KL cost is smallest.

Clean photos have `D` independent pixels; pixel `i` is normal with mean 0, variance $v_i$. On day $t$ of $0, 1, \ldots, T$ each pixel is

$$x_t = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$$

with $c$ the clean pixel and $e$ normal, mean 0, variance 1. The shares fall strictly, $1 > \bar\alpha_0 > \bar\alpha_1 > \ldots > \bar\alpha_T > 0$. Days form a Markov chain.

A jump goes from day $t$ to an earlier day $s$. Knowing $c$, one draws $x_s$ from the normal law with

$$\text{mean} = \frac{\sqrt{\bar\alpha_t / \bar\alpha_s}\,(1 - \bar\alpha_s)}{1 - \bar\alpha_t}\, x_t + \frac{\sqrt{\bar\alpha_s}\,(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}\, c$$

$$\text{variance} = \frac{(1 - \bar\alpha_s)(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}$$

The restorer uses the same law with $c$ replaced by $\mathbb{E}[c \mid x_t]$. A jump's **cost** is the KL divergence from the first law to the second (natural log), summed over pixels and averaged over all photos and noise. A plan costs the sum of its jumps.

**Write `best_stops(share, variances, K)`.** `share`, shape `(T + 1,)`, holds $\bar\alpha_0, \ldots, \bar\alpha_T$; `variances` has shape `(D,)`.

**Return the least cost and the days of such a plan in visiting order**: `K + 1` integers, first `T`, last `0`, strictly falling. If several plans are cheapest, **any** is accepted.
