Repair `slope_table(W, b, x)` so that it returns the correct Jacobian of a `tanh` layer at `x`.

$$y = \tanh(W x + b)$$

`W` has shape `(m, n)`, `x` length `n`, `b` length `m`. The **Jacobian** has one **row per output** and one **column per input**:

$$J_{ij} = \frac{\partial y_i}{\partial x_j}$$

The starter nudges one input at a time up and down by `H = 0.00001` and divides the change of the outputs by `2H`. It runs without error but is **wrong**: for 3 inputs and 2 outputs it gives 3 rows and 2 columns, and every number is about half of a hand check.

**Repair `slope_table(W, b, x)`** to **return a float array of shape `(m, n)`**. On return, `W`, `b`, `x` must hold the same numbers as before; the program prints `x` after the call. `layer(W, b, x)` is ready. Nudging is accurate enough, and an exact formula is accepted too.

The surrounding program reads the cases and prints the results.
