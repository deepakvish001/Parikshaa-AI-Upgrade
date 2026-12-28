A microphone on a platform runs all day, and a recurrent network guesses the noise level at every step. Sending the slope back through a whole day costs too much memory. So the day is cut into **chunks** of `k` steps, and the slope never crosses a border between chunks.

For each row, with $h_0 = 0$ and $t = 1..T$:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad o_t = h_t \cdot v, \quad L = \frac{1}{2} \sum_{i,t} (o_{i,t} - y_{i,t})^2$$

The first chunk is steps 1 to `k`, the next `k+1` to `2k`, and so on; the last one may be shorter. **Forward nothing is cut**: the state at the end of a chunk is handed to the next chunk as it is. **Backward** the next chunk treats this handed-over state as a **fixed number**: it does not ask how the state was made. The weights stay the same for all chunks.

The *cut gradient* $G_k$ is the sum over all chunks of the slope of the chunk's loss for `U` under this rule. The *full gradient* $G$ is the ordinary slope of $L$ for `U`, with no cut.

**Write `cut_blame(X, Y, W, U, b, v, k)`.** Shapes: `X (N, T, D)`, `Y (N, T)`, `W (D, H)`, `U (H, H)`, `b (H,)`, `v (H,)`. Return $G_k$ of shape `(H, H)` and the gap

$$\text{gap} = \frac{\|G_k - G\|}{\|G\|}$$

where $\|\cdot\|$ is the square root of the sum of squares of all entries. If $G$ is all zeros, the gap is 0. Do not change the inputs. Loop over steps, not over rows.
