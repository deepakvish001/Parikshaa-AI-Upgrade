**Reach the bar.** A pottery class writes down ten numbers for every pot. Later it writes whether the pot cracked (1) or not (0). The ten numbers come in this order:

- the heat of the kiln, the water left in the clay (percent), the thickness of the wall (mm);
- the days of drying, the weight (kg), the sand in the clay (percent);
- the hours in the kiln, the dampness of the air (percent), the grain size of the sand (mm);
- the speed of cooling (degrees an hour).

Each kiln has its own hidden rule, and it is not a simple one.

For every kiln you get training pots and validation pots with their labels, and new pots without labels. In the larger kilns about 1 label in 25 was written down wrong; the new pots are judged by what really happened to them.

**Write `learn_and_tell(X, y, Xv, yv, Xnew)`.** `X` and `Xv` are float arrays of shape `(n, 10)` and `(v, 10)`, `y` and `yv` hold 0 and 1, and `Xnew` has the shape `(m, 10)`. Train a small network with one hidden layer from nothing, with NumPy only, and return an array of `m` values 0 or 1, one for each new pot.

**The bar:** in every case at least **84 percent** of the new pots must be right. In the larger kilns a straight line through the ten numbers gets only a little more than half, and a vote of the most similar known pots about 3 of 4.

You choose the width, the starting weights, the rate, the batches, the number of epochs and the moment to stop. What you need:

$$h = \tanh(x W + b), \qquad s = h \cdot u + c, \qquad p = \frac{1}{1 + e^{-s}}$$

$$\text{loss} = -\frac{1}{|B|} \sum_{i \in B} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right), \qquad \frac{\partial\, \text{loss}}{\partial s_i} = \frac{p_i - y_i}{|B|}$$

Here $x$ is one pot, $W$, $b$, $u$ and $c$ are the weights (with $k$ hidden units $W$ has shape $10 \times k$, $b$ and $u$ have $k$ numbers, $c$ is one number), and $B$ is a batch of pots. Use a fixed seed, so that two runs of your program say the same. One of the ten numbers may be the same for all pots of a kiln, and there are kilns in which no pot cracks.
