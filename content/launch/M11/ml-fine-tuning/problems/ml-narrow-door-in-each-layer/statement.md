A help desk keeps a trained network frozen and puts a small trainable part, a **door**, after each of its `L` layers. All layers keep the width `d`. A door squeezes `d` numbers into `k` numbers, opens them to `d` again, and adds the result to what came in.

For one input column $x$, layer $l$ works in two steps:

$$h = \text{relu}(W_l x + b_l)$$

$$x_{\text{next}} = h + U_l \, \text{relu}(D_l h)$$

Here $\text{relu}(z) = \max(z, 0)$ for each number. $W_l$ has shape `(d, d)` and $b_l$ has `d` numbers; both are frozen. $D_l$ has shape `(k, d)` and $U_l$ has shape `(d, k)`; both are trained. `k` can differ from layer to layer. The next layer gets $x_{\text{next}}$, and the last one is the output.

**Write `through_layers(X, layers)`.** `X` has shape `(n, d)`, one input in each row. `layers` is a list of tuples `(W, b, D, U)`, first layer first. Return three things in this order:

1. the outputs, shape `(n, d)`;
2. the **share** of trained numbers: all numbers in the `D` and `U` matrices, divided by all numbers in all of `W`, `b`, `D`, `U`;
3. the **drift**: the largest absolute difference, over all inputs and places, between these outputs and the outputs of the frozen network alone, where every layer gives just $h$ and has no door.

Do not change the inputs. The program around your function reads the cases and prints the results.
