A **layer** is a group of neurons that all look at the same inputs. A network is a chain of layers: what one layer gives out is what the next one takes in.

The **shape** of an array is its number of rows and columns. We always write shapes like this:

- The input `X` has shape `(n, d)`: `n` rows, one per example, and `d` numbers in each row.
- A layer has weights `W` of shape `(d_in, d_out)`: one row for each number coming in, one column for each neuron.
- It has a bias `b` of shape `(d_out,)`: one number per neuron.
- Its output is $Z = X W + b$, in code `Z = X @ W + b`, of shape `(n, d_out)`. This `Z` is the input of the next layer.

A layer **fits** when its `d_in` is equal to the number of columns that come into it.

**Write `layer_shapes(n, d, weights)`.** `weights` is a list of pairs `(rows, columns)`, the shapes of `W` of layer 1, layer 2 and so on. Go through the layers in order and stop at the first one that does not fit. Return two things:

1. a list with one triple `(length of b, rows of Z, columns of Z)` for each layer before the stop;
2. the number of the layer that does not fit, counted from 1, or `0` if all layers fit.

The program around your function reads the cases and prints the results.
