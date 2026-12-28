Clean photos have `D` pixels, independent of each other. Pixel `i` is normal with mean 0 and variance $v_i$. A photo $c$ gets worse over the days $0, 1, \ldots, T$. On day $t$ each pixel is

$$x_t = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$$

with $e$ normal, mean 0, variance 1. The shares fall strictly, $1 > \bar\alpha_0 > \bar\alpha_1 > \ldots > \bar\alpha_T > 0$, so day 0 is almost clean. The days form a chain: going on from day $s$ to a later day $t$ depends only on $x_s$ and fresh noise.

A restorer goes back from day `T` to day 0 in **exactly `K` jumps**. A jump goes from day $t$ to any earlier day $s$. Whoever knows $c$ would draw $x_s$, pixel by pixel, from the normal law with

$$\text{mean} = \frac{\sqrt{\bar\alpha_t / \bar\alpha_s}\,(1 - \bar\alpha_s)}{1 - \bar\alpha_t}\, x_t + \frac{\sqrt{\bar\alpha_s}\,(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}\, c$$

$$\text{variance} = \frac{(1 - \bar\alpha_s)(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}$$

The restorer does not know $c$. It uses the same law with $c$ replaced by $\mathbb{E}[c \mid x_t]$, the average of all clean photos that fit $x_t$.

The **cost of a jump** is the KL divergence from the first law (which knows $c$) to the second one, with the natural log, summed over the pixels and averaged over all photos and all noise. The cost of a plan is the sum over its jumps. All other terms of the bound on the photo's log-likelihood are the same for every plan, so the cheapest plan is the best sampler with `K` jumps.

**Write `best_stops(share, variances, K)`.** `share` has shape `(T + 1,)` and holds $\bar\alpha_0, \ldots, \bar\alpha_T$; `variances` has shape `(D,)`. Return the least cost and the days of such a plan in the order they are visited: `K + 1` integers, first `T`, last `0`, strictly falling. If several plans are cheapest, **any** of them is accepted.
