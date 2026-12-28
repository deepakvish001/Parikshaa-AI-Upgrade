Now and then one batch gives a huge gradient, and one step ruins hours of training. Two caps are in use. The gradients of a model come as a list `grads` of arrays, one per layer, with different shapes.

**Cap each number.** Every number $g$ goes to the nearest value between $-\text{wall}$ and $\text{wall}$. So a 7 with wall 2 becomes 2, a -7 becomes -2, and a 1 stays 1.

**Cap the length.** Read all numbers of **all** arrays as one long vector. Its length is

$$\text{norm} = \sqrt{\sum g^2}$$

If the norm is larger than `limit`, multiply every number by $\text{limit} / \text{norm}$, the same factor for all arrays. If not, every number stays as it is. Nothing is added to the norm.

One of the two caps can turn the gradient to another direction. Measure it for the first cap: with $g$ all old numbers and $h$ the numbers after the wall, both as one long vector,

$$\cos = \frac{\sum g \cdot h}{\|g\| \cdot \|h\|}$$

A cosine of 1 means the same direction. If all gradients are zero, the cosine is 1 by rule, and both results are zeros.

**Write `cap_both_ways(grads, wall, limit)`.** Return three things: the list after the wall, the list after the length cap, and the cosine. Both lists hold new float arrays with the same shapes in the same order. The arrays in `grads` must **not change**.

The program around your function reads the cases, checks shapes and inputs, and prints the results.
