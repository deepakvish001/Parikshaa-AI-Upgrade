Find the constant baseline that makes a policy-gradient estimate vary least, and the variance with and without it.

**Write `quietest(share, scores, points)`.** `share` holds $w_s$, the chance of each of `m` marks; `scores` and `points` are `(m, k)`. From mark $s$:

$$\pi_{s,a} = \frac{\exp(z_{s,a})}{\sum_j \exp(z_{s,j})}$$

and throw $a$ always earns $r_{s,a}$. One throw gives the lesson, shape `(m, k)`:

$$g(s, a) = (r_{s,a} - b) \cdot \nabla_z \log \pi_{s,a}$$

$b$ is one baseline (**par score**) for all marks. It does not change the average lesson, only how much it jumps:

$$V(b) = \mathbb{E}\|g\|^2 - \|\mathbb{E}\,g\|^2$$

$\|\cdot\|^2$ is the sum of squares of all `m · k` entries; the mean is over the random mark and throw.

**Return three numbers:** the $b$ with the smallest $V(b)$, then $V(0)$, then $V$ at that $b$. Use exact means over all marks and throws; draw nothing at random. If `k` is 1, every lesson is zero: return 0 for all three. Do not change the inputs.
