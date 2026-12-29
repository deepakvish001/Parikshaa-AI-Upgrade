Train weights with proximal gradient descent on a squared loss with an L1, L2 and group penalty.

`group[j]` is the sensor of reading `j`. The cost is

$$F(w) = \frac{1}{2n}\|Xw - y\|^2 + R(w)$$

$$R(w) = a \sum_j |w_j| + \frac{b}{2} \sum_j w_j^2 + c \sum_g \|w_g\|$$

where $w_g$ holds the weights of sensor $g$ and $\|\cdot\|$ is the root of the sum of squares. Start with all weights 0 and do `rounds` rounds of two moves:

1. $v = w - \text{step} \cdot \nabla$, where $\nabla$ is the slope of $\frac{1}{2n}\|Xw - y\|^2$ at the present $w$.
2. The new $w$ is the $z$ with the smallest

$$\frac{1}{2 \cdot \text{step}} \|z - v\|^2 + R(z)$$

The second move has one exact answer. Work it out by hand; do not search with small steps.

**Write `train(X, y, group, step, a, b, c, rounds)`.** `X` is a float array of shape `(n, d)`, `y` `(n,)`, `group` an integer array of shape `(d,)`. A sensor's readings need not be side by side, and some sensor numbers may have no reading. `a`, `b`, `c` can be 0.

**Return the final `w` of shape `(d,)` and $F(w)$.** Do not change the inputs.
