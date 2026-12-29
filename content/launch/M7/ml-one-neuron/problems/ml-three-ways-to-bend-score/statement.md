Apply one of three activation functions to every score.

- **sigmoid** maps every score into the range from 0 to 1:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

- **tanh** maps every score into the range from −1 to 1:

$$\tanh(z) = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$$

- **relu** keeps a positive score as it is and turns every other score into 0:

$$\text{relu}(z) = \max(0, z)$$

Here $e$ is 2.71828…, and `np.exp(a)` gives $e^{a}$.

**Write `bend(scores, name)`.** `scores` is a float array of shape `(n,)` and `name` is `sigmoid`, `tanh` or `relu`.

**Return** a float array of shape `(n,)`: the activation of each score. Scores go from −1000 to 1000, and for each of them the answer must be an ordinary number.
