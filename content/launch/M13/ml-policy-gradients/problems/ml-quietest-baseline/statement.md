At the ring toss stall a small robot learns from single throws. A throw starts from one of `m` marks on the floor; mark $s$ comes with the chance $w_s$. The robot has a row of `k` scores $z_s$ for every mark and picks throw $a$ with the chance

$$\pi_{s,a} = \frac{\exp(z_{s,a})}{\sum_j \exp(z_{s,j})}$$

Throw $a$ from mark $s$ always earns $r_{s,a}$ points. After **one** throw the robot takes this table of the shape `(m, k)` as its lesson:

$$g(s, a) = (r_{s,a} - b) \cdot \nabla_z \log \pi_{s,a}$$

The number $b$ is the **par score**, one number for all marks. It never changes what the robot learns on average, but it changes how much a single lesson jumps about. The jumpiness is

$$V(b) = \mathbb{E}\|g\|^2 - \|\mathbb{E}\,g\|^2$$

where $\|\cdot\|^2$ is the sum of the squares of all `m · k` entries, and the mean is over the random mark and the random throw.

**Write `quietest(share, scores, points)`.** `share` holds the $w_s$, and `scores` and `points` have the shape `(m, k)`. Return three numbers: the par score $b$ with the smallest $V(b)$, then $V(0)$, then $V$ at that par score. These are exact means over all marks and throws: draw nothing at random. If `k` is 1, every lesson is zero and every par score is equally good: return 0 for all three. Do not change the inputs.
