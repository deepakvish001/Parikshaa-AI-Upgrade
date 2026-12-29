Compute the loss of a state space model that reads `T` numbers, and its exact gradients, including for the step sizes.

It reads $x_1, ..., x_T$ and keeps `N` memory places $h$, all zeros at the start. Place $j$ has a rate $a_j \le 0$, and reading number $t$ takes a time $s_t > 0$ of its own. During that time the memory follows $h' = a_j h + b_j x_t$ exactly, which gives

$$h_{t,j} = \exp(a_j s_t)\, h_{t-1,j} + b_j\, \phi(a_j, s_t)\, x_t, \quad \phi(a, s) = \frac{\exp(a s) - 1}{a}$$

For $a = 0$ take the limit, $\phi(0, s) = s$. The output and the loss are

$$y_t = \sum_j c_j h_{t,j}, \quad L = \frac{1}{2} \sum_t (y_t - g_t)^2$$

where $g_t$ is the wanted output.

**Write `trace_blame(x, g, s, a, b, c)`.** `x`, `g` and `s` have shape (T,), and `a`, `b` and `c` have shape (N,). **Return five things:** the loss $L$ and its exact partial derivatives with respect to `a`, `b`, `c` (shape (N,) each) and `s` (shape (T,)).

Every step size $s_t$ is a number of its own: the derivative with respect to $s_t$ keeps the other step sizes fixed. For a rate of 0 the derivative with respect to $a_j$ is the limit too; it is usually **not** 0. Rates can be 0 or extremely close to 0, and the answer must be exact there as well.

`T` can be 20000, so reading the whole text again for every step size is far too slow. Do not change the inputs.

The program around your function reads the cases and prints the results.
