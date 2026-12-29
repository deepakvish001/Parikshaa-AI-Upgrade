Train a one-hidden-layer network and count how many different neurons it really has.

The layer has $H$ neurons and the network gives one number per row. With row $x_i$, incoming weights $w_j$ (a row of `W`) and outgoing weight $a_j$:

$$h_{ij} = \tanh(w_j \cdot x_i), \quad \hat{y}_i = \frac{1}{H} \sum_{j=1}^{H} a_j h_{ij}, \quad e_i = \hat{y}_i - y_i$$

The loss is the mean of $e_i^2$ over the $N$ rows, with gradients

$$\frac{\partial L}{\partial a_j} = \frac{2}{N H} \sum_i e_i h_{ij}, \quad \frac{\partial L}{\partial w_j} = \frac{2}{N H} \sum_i e_i a_j (1 - h_{ij}^2) x_i$$

One step computes both gradients from the same old weights and all rows, then takes `rate` times the gradient away from `a` and `W`. There are no bias terms.

**Write `train_twins(X, y, W, a, rate, steps)`.** `X` has shape `(N, D)`, `y` `(N,)`, `W` `(H, D)`, `a` `(H,)`. Take `steps` steps and return:

1. how many different neurons there are after training. Two are the same when their outgoing weights and all incoming weights are equal (in exact arithmetic, not to the last bit of a float),
2. the loss before the first step,
3. the loss after the last step.

Do not change the inputs. In every test, neurons that start different also end different.
