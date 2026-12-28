A team filled the start of a wide hidden layer by copying a few neurons many times. The layer has thousands of neurons and still learns like a tiny one. You will train it and count how many different neurons it really has.

The network has one hidden layer with $H$ neurons and gives one number for each row. With row $x_i$, incoming weights $w_j$ (a row of `W`) and outgoing weight $a_j$ of neuron $j$:

$$h_{ij} = \tanh(w_j \cdot x_i), \quad \hat{y}_i = \frac{1}{H} \sum_{j=1}^{H} a_j h_{ij}, \quad e_i = \hat{y}_i - y_i$$

The loss is the mean of $e_i^2$ over the $N$ rows. Its gradients are:

$$\frac{\partial L}{\partial a_j} = \frac{2}{N H} \sum_i e_i h_{ij}, \quad \frac{\partial L}{\partial w_j} = \frac{2}{N H} \sum_i e_i a_j (1 - h_{ij}^2) x_i$$

One step works out both gradients from the same old weights and all rows, and then takes `rate` times the gradient away from `a` and from `W`. There are no bias terms.

**Write `train_twins(X, y, W, a, rate, steps)`.** `X` has shape `(N, D)`, `y` has shape `(N,)`, `W` has shape `(H, D)` and `a` has shape `(H,)`. Take `steps` steps. Return three numbers:

1. how many different neurons there are after training. Two neurons are the same when their outgoing weights and all their incoming weights are equal (in exact arithmetic, not up to the last bit of a float),
2. the loss before the first step,
3. the loss after the last step.

Do not change the inputs. Neurons that start different also end different in every test.

The program around your function reads the cases and prints the results.
