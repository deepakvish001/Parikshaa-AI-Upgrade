A seed shop gives every seed a **score** $z$. A high score means the seed will probably sprout, a low one means it probably will not. The score can be any number, so the shop turns it into a chance between 0 and 1:

$$p = \frac{1}{1 + e^{-z}}$$

Here $e$ is about 2.71828. A score of 0 gives a chance of one half.

The shop also needs two logarithms for every seed: $\log(p)$, for the case that the seed sprouts, and $\log(1 - p)$, for the case that it does not. Both are natural logarithms (base $e$).

**Write `seed_chances(z)`.** `z` is a 1-D float array of `n` scores. Return three arrays of length `n`: the chances $p$, the values $\log(p)$ and the values $\log(1 - p)$. The answers must be right for very large and very small scores too: every one of them is a finite number. Do not change `z`.

The program around your function reads the cases and prints the results.
