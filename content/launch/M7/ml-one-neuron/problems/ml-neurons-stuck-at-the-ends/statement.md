Harpreet's sweet shop checks its boxes with `k` sigmoid neurons. For every box each neuron makes a score $z$ and then an output $s$ between 0 and 1:

$$s = \frac{1}{1 + e^{-z}}$$

Here $e$ is the fixed number 2.71828…, and `np.exp(a)` gives $e^{a}$.

The **slope** of the sigmoid at a score says how fast the output changes when the score changes a little. It can be found from the output alone:

$$\text{slope} = s \cdot (1 - s)$$

When the slope is close to 0, the neuron is stuck: even a good push on its score hardly changes its output, so it can hardly learn. This is called **saturation**. Harpreet has the log of one run and wants to know which neurons are stuck.

**Write `stuck_share(Z, limit)`.** `Z` is a float array with shape `(n, k)`: one row for each box, one column for each neuron, and the numbers are the scores $z$. A neuron is **stuck** on a box when its slope there is **less than** `limit`. Return two things: an array with shape `(k,)` with the share of boxes on which each neuron is stuck, from 0 to 1, and the number of the neuron with the largest share. Neurons are numbered from 0. If several have the largest share, return the smallest number.

The program around your function reads the cases and prints the results.
