The feed-forward layer of a transformer widens each word, bends the numbers, and narrows them again. The old bend $\max(0, z)$ has a sharp corner at 0. Newer models use a smooth one. Write three versions of the layer; `kind` says which.

`x` has shape `(n, d)`: `n` words as rows, `d` numbers each. There are no biases.

**`gelu`** and **`gelu_tanh`**: the middle size is $h = 4d$, and $y = g(x A) \cdot C$ with $A$ of shape `(d, h)` and $C$ of shape `(h, d)`. The bend $g$ works number by number:

$$\text{gelu}: \ g(z) = \frac{z}{2} \cdot \left(1 + \text{erf}\left(\frac{z}{\sqrt{2}}\right)\right)$$

$$\text{gelu\_tanh}: \ g(z) = \frac{z}{2} \cdot \left(1 + \tanh\left(\sqrt{\frac{2}{\pi}} \cdot (z + 0.044715\, z^3)\right)\right)$$

`erf` is the error function; Python has it as `math.erf`, for one number at a time.

**`swiglu`**: one half makes a gate, the other half goes through it. With $G$ and $V$ of shape `(d, h)`, $C$ of shape `(h, d)` and $\odot$ for the product number by number,

$$y = \left(s(x G) \odot (x V)\right) C \qquad s(z) = \frac{z}{1 + e^{-z}}$$

Three matrices would cost more than two, so $h$ is smaller: take $8d / 3$ **rounded down** to a whole number, then go **up** to the nearest multiple of `multiple` (stay if it is one already).

**Write `soft_layer(x, kind, multiple, weights)`.** `x` is a float64 array, `kind` a string, `multiple` a whole number that only `swiglu` uses. `weights` is one flat float64 array with all matrices one after another, each row by row: $A, C$ or $G, V, C$. Return $h$ and the array $y$ of shape `(n, d)`. Numbers of `x` times the weights can pass 1000 in size, and the answer must still be right. Do not change the inputs.

The program around your function reads the cases and prints the results.
