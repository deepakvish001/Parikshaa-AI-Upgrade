For a model kind and its data, return the parameter that maximises the log likelihood, and that maximum.

- `coin`: $x$ is 1 or 0, chance of 1 is $p$, of 0 is $1 - p$.
- `count`: $x$ whole, chance $\lambda^x e^{-\lambda} / x!$, $\lambda \ge 0$ ($0^0 = 1$, $0! = 1$).
- `wait`: density $r e^{-r x}$, $r > 0$.
- `bell`: density $\frac{1}{\sqrt{2 \pi v}} e^{-(x - m)^2 / (2v)}$, centre $m$, variance $v > 0$.

Values are independent, so

$$L = \sum_{i=1}^{n} \log f(x_i)$$

**Write `best_setting(kind, x)`.** `kind` is one of the four words, `x` a 1-D float array.

**Return a list: the setting that maximises $L$, then that $L$.** The setting is one number $p$, $\lambda$ or $r$; for `bell` two numbers, $m$ then $v$. The best setting may be 0 or 1 for `coin` and 0 for `count`; a value with chance 1 adds 0 to $L$. The surrounding program reads the cases and prints the results.
