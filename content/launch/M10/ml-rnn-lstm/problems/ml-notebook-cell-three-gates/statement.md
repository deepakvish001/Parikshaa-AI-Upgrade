Meera typed a recurrent cell with three gates into her notebook to follow long lecture notes. The program runs, no shape is wrong and no warning appears. But some numbers of the hidden state come out **larger than 1**, and nothing matches a trusted run with the same weights, not even after one word. **Find what is wrong in `read_notes` and repair it.** Two places are broken.

This is what the cell must do. For the word $x_t$ and the old hidden state $h_{t-1}$, both rows, first make one long row of `4 * k` numbers:

$$a_t = x_t W + h_{t-1} U + b$$

Cut it into four parts of `k` numbers, in this order: $a^f$ for the forget gate, $a^i$ for the input gate, $a^g$ for the new content, $a^o$ for the output gate. Then, with the old cell state $c_{t-1}$:

$$c_t = \sigma(a^f) \odot c_{t-1} + \sigma(a^i) \odot \tanh(a^g)$$

$$h_t = \sigma(a^o) \odot \tanh(c_t)$$

Here $\sigma(a) = 1 / (1 + e^{-a})$ and $\odot$ multiplies place by place.

**The function is `read_notes(X, h0, c0, W, U, b)`.** `X` is `(n, T, d)`: note, time, number. `h0` and `c0` are `(n, k)`, `W` is `(d, 4k)`, `U` is `(k, 4k)` and `b` is `(4k,)`. It returns the last hidden states $h_T$ and the last cell states $c_T$, both `(n, k)`. It must not change its inputs. The helper `sigmoid` is correct.

The program around the function reads the cases and prints the results.
