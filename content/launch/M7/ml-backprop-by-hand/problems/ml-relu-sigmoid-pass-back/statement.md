A layer of a network ends with a bend: every score $z$ goes through ReLU or through the sigmoid, each on its own, and gives an output $a$.

- `relu`: $a = \max(0, z)$, with slope 0 at exactly $z = 0$
- `sigmoid`: $a = \frac{1}{1 + e^{-z}}$

Training needs the way back. The rest of the network has already told us, for every output $a$, how fast the loss $L$ (the number that says how wrong the network is) grows when that $a$ grows. This is the **incoming gradient** $G = \frac{\partial L}{\partial A}$. Now we want the same for the scores: $\frac{\partial L}{\partial Z}$.

**Write `pass_back(name, Z, G)`.** `name` is `"relu"` or `"sigmoid"`. `Z` holds the scores **before** the bend and `G` the incoming gradient. Both are float arrays of shape `(n, m)`: one row per example, one column per unit. Return an array of shape `(n, m)` with the gradient for every score. Scores can be as large as 1000 in size, and the answer must stay a plain number there. Do not change the inputs.

The program around your function reads the cases and prints the results.
