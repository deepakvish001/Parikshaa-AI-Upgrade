A small layer of a neural network turns `n` inputs into `m` outputs:

$$y = \tanh(W x + b)$$

`W` has shape `(m, n)`, `x` has length `n` and `b` has length `m`. The **Jacobian** is the table of all its slopes. It has one **row for each output** and one **column for each input**, so its shape is `(m, n)`:

$$J_{ij} = \frac{\partial y_i}{\partial x_j}$$

The starter holds a program that should fill this table by nudging one input at a time: up by `H = 0.00001`, down by `H`, and dividing the change of the outputs by `2H`. It runs without an error, but it is **wrong**. For a layer with 3 inputs and 2 outputs it gives back 3 rows and 2 columns, and every number in it is about half of what a check by hand gives.

**Repair `slope_table(W, b, x)`** so that it returns the Jacobian at `x`, a float array of shape `(m, n)`. When it returns, `W`, `b` and `x` must hold the same numbers as before; the program prints `x` after the call to check. `layer(W, b, x)` is ready for you. The nudging method is exact enough for the tolerance, and an exact formula is accepted too.

The program around your function reads the cases and prints the results.
