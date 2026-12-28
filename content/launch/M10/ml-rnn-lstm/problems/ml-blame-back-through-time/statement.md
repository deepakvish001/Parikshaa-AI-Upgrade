A post office trains a small recurrent network that reads an address piece by piece and names the kind of each piece (house, street, city, ...). For training it needs the loss and its slope for every weight.

For each row the state starts at zeros, $h_0 = 0$, and at each step $t = 1..T$

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad z_t = h_t V + c, \quad p_t = \text{softmax}(z_t)$$

`Y[i, t]` is the right kind, a number from 0 to `K-1`, or `-1` when nobody marked this piece. An unmarked piece adds nothing to the loss, but it still changes the state. With $M$ marked pieces in the **whole batch**, the loss is

$$L = -\frac{1}{M} \sum_{\text{marked } (i,t)} \log p_t[Y_{i,t}]$$

with the natural logarithm.

**Write `loss_and_blame(X, Y, W, U, b, V, c)`.** Shapes: `X (N, T, D)`, `Y (N, T)` integers, `W (D, H)`, `U (H, H)`, `b (H,)`, `V (H, K)`, `c (K,)`. Return `loss, dW, dU, db, dV, dc`: the loss and its exact gradient for each weight, each in the shape of its weight. The same weights work at every step, so their gradient adds up over all steps and rows, and a mistake at a late step reaches back to **all** earlier steps.

At least one piece is marked. Scores `z` can be several hundred in size; the loss must stay finite. Do not change the inputs. Loop over steps, not over rows.
