Measure how strongly the last state of a simple RNN still depends on each earlier state. The network uses words and states as rows:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad t = 1, \dots, T$$

For a lag $l$ from 0 to $T$, take the Jacobian (the matrix of all slopes) of the last state with respect to the state $l$ steps earlier. Its **size** is the Frobenius norm, the square root of the sum of its squared entries:

$$S_l = \left\| \frac{\partial h_T}{\partial h_{T-l}} \right\|, \quad \|A\| = \sqrt{\sum_i \sum_j A_{ij}^2}$$

At lag 0 the matrix is the identity, so $S_0 = \sqrt{k}$. The slope of $\tanh(z)$ is $1 - \tanh(z)^2$.

**Write `memory_reach(X, h0, W, U, b, floor)`.** It gets one sentence: `X` is `(T, d)`, `h0` is `(k,)`, `W` is `(d, k)`, `U` is `(k, k)`, `b` is `(k,)`, and `floor` is a number above 0. **Return two things:**

- the sizes $S_0, S_1, \dots, S_T$ as an array of length `T + 1`;
- the **smallest** lag whose size is **strictly below** `floor`, or `-1` if there is none.

A size may rise again after it has fallen; that does not change the answer. Do not change the inputs.

The program around your function reads the cases and prints the results. `T` can be 3000, so starting again for every lag is too slow.
