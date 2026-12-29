Clip a list of gradient arrays in two ways, and measure how much the first way turns the gradient.

The gradients come as a list `grads` of arrays, one per layer, with different shapes.

**Clip each number.** Every number $g$ goes to the nearest value between $-\text{wall}$ and $\text{wall}$. So 7 with wall 2 becomes 2, -7 becomes -2, and 1 stays 1.

**Clip the length.** Read all numbers of **all** arrays as one long vector, with length

$$\text{norm} = \sqrt{\sum g^2}$$

If the norm is larger than `limit`, multiply every number by $\text{limit} / \text{norm}$, the same factor for all arrays. Otherwise numbers stay as they are. Nothing is added to the norm.

**The turn.** With $g$ all old numbers and $h$ the numbers after clipping by value, each as one long vector:

$$\cos = \frac{\sum g \cdot h}{\|g\| \cdot \|h\|}$$

A cosine of 1 means the same direction. If all gradients are zero, the cosine is 1 by rule, and both results are zeros.

**Write `cap_both_ways(grads, wall, limit)`.** Return: the list after clipping by value, the list after clipping by length, and the cosine. Both lists hold new float arrays with the same shapes in the same order. The arrays in `grads` must **not change**.
