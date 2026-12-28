The door sensors of Ishaan's hostel in Shillong run a small trained network. To save space it was written into the chip as one flat list of numbers. Bring it back to life and run it.

The network has `m` layers. `sizes` holds `m + 1` whole numbers: the input size, then the number of units of each layer. For layer `k`, counted from 0, the input size is `sizes[k]` and the number of units is `sizes[k+1]`.

The list `flat` holds the layers one after another. For one layer it holds:

1. all weights of its unit 0, one for each input, then all weights of its unit 1, and so on;
2. then one bias for each unit, but **only if** `has_bias[k]` is 1. If it is 0, the layer has no bias and the list goes straight on to the next layer.

`X` has shape `(n, sizes[0])`, one row per example. Every layer, also the last one, takes the table $A$ coming from the layer before it and gives

$$Z = A W + b, \quad A_{next} = f(Z)$$

where $W$ has shape `(inputs, units)`, $b$ has one number per unit, and $f$ is the layer's **activation**, used on each number. Its name is in `acts[k]`:

- `linear`: $f(z) = z$
- `relu`: $f(z) = \max(0, z)$
- `tanh`: the hyperbolic tangent
- `sigmoid`: $f(z) = \frac{1}{1 + \exp(-z)}$

**Write `run_saved(flat, sizes, acts, has_bias, X)`.** Return the output of the last layer, of shape `(n, sizes[m])`. The list always has exactly the right length. Do not change the inputs.

The program around your function reads the cases and prints the results.
