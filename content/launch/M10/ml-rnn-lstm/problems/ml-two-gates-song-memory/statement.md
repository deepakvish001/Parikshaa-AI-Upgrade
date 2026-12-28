A radio station wants to sort song lines by mood. One word can set the mood, and ten small words after it should not wash it away. So the cell gets two **gates**: rows of numbers from 0 to 1 that decide how much of the old memory is used and how much is written over.

For the word $x_t$ and the old state $h_{t-1}$, both rows, one step is:

$$z_t = \sigma(x_t W_z + h_{t-1} U_z + b_z), \quad r_t = \sigma(x_t W_r + h_{t-1} U_r + b_r)$$

$$c_t = \tanh(x_t W_c + (r_t \odot h_{t-1}) U_c + b_c)$$

$$h_t = (1 - z_t) \odot h_{t-1} + z_t \odot c_t$$

$z_t$ is the update gate, $r_t$ the reset gate, $c_t$ the candidate, $\odot$ multiplies place by place and $\sigma(a) = 1 / (1 + e^{-a})$. Books differ, so note our two choices: an update gate of **1 takes the candidate** and 0 keeps the old state; the reset gate is applied to the old state **before** the product with $U_c$.

**Write `song_memory(X, h0, W, U, b)`.** `X` is `(n, T, d)`: line, time, number. `h0` is `(n, k)`. The three sets of weights are stacked on the first axis in the order update, reset, candidate: `W` is `(3, d, k)`, `U` is `(3, k, k)`, `b` is `(3, k)`. Return two arrays: the last states $h_T$, shape `(n, k)`, and for each line the mean of all its `T * k` update gate values, shape `(n,)`. The numbers in `X` can be as large as 1000, and no answer may be `nan`. Do not change the inputs.

The program around your function reads the cases and prints the results.
