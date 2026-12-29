Turn each score $z$ into a chance between 0 and 1 and its two logarithms, without breaking on very large or very small scores.

$$p = \frac{1}{1 + e^{-z}}$$

Here $e$ is about 2.71828. A score of 0 gives a chance of one half. You also need $\log(p)$ (the seed sprouts) and $\log(1 - p)$ (it does not), both natural logarithms (base $e$).

**Write `seed_chances(z)`.** `z` is a 1-D float array of `n` scores. **Return three arrays** of length `n`: the chances $p$, the values $\log(p)$ and the values $\log(1 - p)$. The answers must be right for very large and very small scores too: every one of them is a finite number. Do not change `z`.
