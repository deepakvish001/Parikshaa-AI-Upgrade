A clinic keeps a diary of numbers. For each kind of number it has picked a model, a formula that says how likely a value $x$ is. Every model has a **setting** that the clinic does not know:

- `coin`: $x$ is 1 (came back) or 0 (did not). The chance of 1 is $p$, the chance of 0 is $1 - p$.
- `count`: $x$ is a whole number of patients in an hour. Its chance is $\lambda^x e^{-\lambda} / x!$ with $\lambda \ge 0$. (Here $0^0 = 1$ and $0! = 1$.)
- `wait`: $x$ is a waiting time. Its density is $r e^{-r x}$ with $r > 0$.
- `bell`: $x$ is a temperature. Its density is $\frac{1}{\sqrt{2 \pi v}} e^{-(x - m)^2 / (2v)}$ with centre $m$ and variance $v > 0$.

The values of a diary do not depend on each other. So for one setting, multiply the chances (or densities) of all its values: a bigger product means that this setting explains the diary better. The product is a tiny number, so we write down its natural log, $L$:

$$L = \sum_{i=1}^{n} \log f(x_i)$$

where $f$ is the model's chance or density and $x_1, \ldots, x_n$ are the values.

**Write `best_setting(kind, x)`.** `kind` is one of the four words and `x` is a 1-D float array. Return a list: the setting that makes $L$ as large as possible, then that largest $L$. The setting is $p$, $\lambda$ or $r$, one number; for `bell` it is two numbers, $m$ and then $v$. The best setting may be 0 or 1 for `coin` and 0 for `count`; a value that has chance 1 adds 0 to $L$.

The program around your function reads the cases and prints the results.
