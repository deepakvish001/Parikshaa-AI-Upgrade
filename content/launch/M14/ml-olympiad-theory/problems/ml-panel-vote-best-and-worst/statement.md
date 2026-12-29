Each model's accuracy is known, but not how their mistakes are linked. Find the best and worst possible chance that the panel is right.

**Write `vote_range(p, k)`.** `p` is a 1-D float array of length `n`: model `i` is right with chance `p[i]`. `k` is an `int` from 1 to `n`. The panel is **right** when **at least `k`** of its `n` models are right:

$$V = \text{chance that at least } k \text{ of the } n \text{ models are right}$$

**Return two numbers, `low` and `high`**: the smallest and largest value $V$ can take over **all** joint patterns of right and wrong where each model `i` is right with chance exactly `p[i]`. Both values must really be reached by some pattern; a bound no pattern meets is not the answer. The models are not independent unless a pattern makes them so. Do not change `p`.
