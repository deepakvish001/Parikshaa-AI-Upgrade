Repair `walk(x0, s, a, b, z, u)`, a Metropolis-Hastings sampler for waiting times.

The target for $x > 0$ is proportional to

$$p(x) = x^{a} \cdot e^{-b x}$$

One step from $x$:

1. Propose $y = x \cdot e^{s z}$, with $z$ standard normal.
2. Move to $y$ if the uniform $u$ (0 to 1) is smaller than $A(x, y)$, else stay.

With $q(x, y)$ the proposal density, the move chance must satisfy

$$p(x) \cdot q(x, y) \cdot A(x, y) = p(y) \cdot q(y, x) \cdot A(y, x)$$

and $A$ is the **largest** such chance in 0 to 1, 1 included.

The starter runs but is wrong: with $a = 2$, $b = 1$, $s = 1$ the mean wait should be 3 minutes, but after 200,000 steps it reports about 1.93, and its list has only about 125,000 entries.

**Repair `walk(x0, s, a, b, z, u)`.** The walk starts at `x0`; `z`, `u` are arrays of length `n`, and step `i` uses `z[i]`, `u[i]`.

**Return an array of `n` floats:** the position after each step (the start excluded). Do not change the inputs. The surrounding program prints a summary.
