Compute five activation functions and their slopes. Where ReLU turns a score into 0, these keep a little signal.

Here $a$ is a given positive number and $e$ is the base of the natural log.

- `leaky`: $z$ when $z > 0$, otherwise $a \cdot z$.
- `elu`: $z$ when $z > 0$, otherwise $a \cdot (e^{z} - 1)$.
- `gelu`: $z \cdot \Phi(z)$, where $\Phi(z)$ is the chance that a standard normal number is at most $z$.
- `silu`: $z \cdot \sigma(z)$, where $\sigma$ is the sigmoid.
- `softplus`: the natural log of $1 + e^{z}$.

The two helpers are

$$\Phi(z) = \frac{1}{2} \cdot (1 + \text{erf}(\frac{z}{\sqrt{2}})) \qquad \sigma(z) = \frac{1}{1 + e^{-z}}$$

erf is `math.erf` in Python, for one number at a time. Use this exact form for `gelu`, not an approximation.

**Write `bend(name, z, a)`.** `name` is one of the five words, `z` is a 1-D float array and `a` is a number used only by `leaky` and `elu`.

**Return** two arrays as long as `z`: the values, and the **slopes** (derivative with respect to $z$). At $z = 0$ the slope of `leaky` and of `elu` is $a$. Scores can be as large as 1000 on either side, and every answer must still be an ordinary number.
