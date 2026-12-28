A bus company predicts the speed of a bus on hill roads from `d` readings. Each reading belongs to a sensor: `group[j]` is the number of the sensor that gives reading `j`. The company wants few readings and few sensors, so the cost of the weights `w` has two parts, a miss and a penalty:

$$F(w) = \frac{1}{2n}\|Xw - y\|^2 + R(w)$$

$$R(w) = a \sum_j |w_j| + \frac{b}{2} \sum_j w_j^2 + c \sum_g \|w_g\|$$

Here $w_g$ holds the weights of sensor $g$, and $\|\cdot\|$ is the square root of the sum of squares. $R$ has corners, so plain descent does not land on exact zeros. We train in this way. Start with all weights 0 and do `rounds` rounds. One round has two moves:

1. Use the miss only: $v = w - \text{step} \cdot \nabla$, where $\nabla$ is the slope of $\frac{1}{2n}\|Xw - y\|^2$ at the present $w$.
2. The new $w$ is the row $z$ with the smallest value of

$$\frac{1}{2 \cdot \text{step}} \|z - v\|^2 + R(z)$$

The second move has one exact answer. Work it out by hand and code it; do not search for it with small steps.

**Write `train(X, y, group, step, a, b, c, rounds)`.** `X` is a float array of shape `(n, d)`, `y` a float array of shape `(n,)`, `group` an integer array of shape `(d,)`. The readings of one sensor need not stand side by side, and some sensor numbers may have no reading. `a`, `b` and `c` can be 0. Return the final `w` of shape `(d,)` and $F(w)$. Do not change the inputs.
