For each sigmoid neuron, find the share of rows on which it is stuck, and name the neuron stuck most often.

For each row and neuron, a score $z$ gives an output $s$ between 0 and 1:

$$s = \frac{1}{1 + e^{-z}}$$

Here $e$ is 2.71828…, and `np.exp(a)` gives $e^{a}$. The **slope** of the sigmoid (how fast the output changes with the score) is

$$\text{slope} = s \cdot (1 - s)$$

When the slope is close to 0, the neuron can hardly learn (**saturation**).

**Write `stuck_share(Z, limit)`.** `Z` is a float array of shape `(n, k)`: one row per input, one column for each of the `k` neurons, holding the scores $z$. A neuron is **stuck** on a row when its slope there is **less than** `limit`.

**Return** an array of shape `(k,)` with the share of rows on which each neuron is stuck, from 0 to 1, and the number of the neuron with the largest share. Neurons are numbered from 0. On a tie return the smallest number.
