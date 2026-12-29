Train a small neural network on labelled pots and predict which new pots will crack (1) or not (0).

Ten numbers describe every pot, in this order: kiln heat, water left in the clay (percent), wall thickness (mm), days of drying, weight (kg), sand in the clay (percent), hours in the kiln, air dampness (percent), sand grain size (mm), cooling speed (degrees an hour).

Each kiln has its own hidden rule, not a simple one. You get training and validation pots with labels, and new pots without. In the larger kilns about 1 label in 25 is wrong; new pots are judged by what really happened.

**Write `learn_and_tell(X, y, Xv, yv, Xnew)`.** `X` and `Xv` are float arrays of shape `(n, 10)` and `(v, 10)`, `y` and `yv` hold 0 and 1, and `Xnew` has shape `(m, 10)`. Train a network with one hidden layer from nothing, with NumPy only, and return `m` values 0 or 1.

**The bar:** in every case at least **84 percent** of the new pots must be right. In the larger kilns a straight line gets only a little more than half, and a vote of the most similar known pots about 3 of 4.

You choose the width, starting weights, rate, batches, epochs and stopping point. What you need:

$$h = \tanh(x W + b), \qquad s = h \cdot u + c, \qquad p = \frac{1}{1 + e^{-s}}$$

$$\text{loss} = -\frac{1}{|B|} \sum_{i \in B} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right), \qquad \frac{\partial\, \text{loss}}{\partial s_i} = \frac{p_i - y_i}{|B|}$$

Here $x$ is one pot, $W$, $b$, $u$, $c$ are the weights (with $k$ hidden units $W$ is $10 \times k$, $b$ and $u$ have $k$ numbers, $c$ is one), and $B$ is a batch. Use a fixed seed, so two runs give the same result. One of the ten numbers may be the same for all pots of a kiln, and in some kilns no pot cracks.
