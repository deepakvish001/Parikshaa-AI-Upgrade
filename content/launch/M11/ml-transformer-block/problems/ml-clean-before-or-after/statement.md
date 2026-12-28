A transformer block has two steps, and each step adds its result back to its input. Between the steps the numbers are cleaned by a **layer norm**. The same three parts can stand in two orders, and the two give different models.

The table $x$ has one word per row, shape `(T, d)`. The steps are:

- **mix**: $\text{mix}(x) = M x$. Row $i$ of the result is a sum of all words with the weights in row $i$ of $M$. This stands in for attention.
- **think**: $\text{think}(x) = \max(0,\ x W_1)\, W_2$, on each word alone.

The layer norm number $k$ (1 or 2) works on **each row alone**. For a row $v$ of `d` numbers with mean $\mu$,

$$N_k(v) = g_k \odot \frac{v - \mu}{\sqrt{\sigma^2 + \varepsilon}} + s_k \qquad \sigma^2 = \frac{1}{d} \sum_i (v_i - \mu)^2$$

$\varepsilon$ stands **inside** the root, and the sum is divided by `d`, not by `d - 1`. The gain $g_k$ and the shift $s_k$ are lists of `d` numbers, and $\odot$ multiplies number by number.

**After** (post-norm): clean the sum.

$$x \leftarrow N_1(x + \text{mix}(x)) \qquad x \leftarrow N_2(x + \text{think}(x))$$

**Before** (pre-norm): clean only what goes into the step.

$$x \leftarrow x + \text{mix}(N_1(x)) \qquad x \leftarrow x + \text{think}(N_2(x))$$

**Write `two_orders(x, M, W1, W2, gain, shift, eps, times)`.** The arrays are float64: `x` `(T, d)`, `M` `(T, T)`, `W1` `(d, h)`, `W2` `(h, d)`, `gain` and `shift` `(2, d)`, whose row 0 belongs to $N_1$ and row 1 to $N_2$. Start from `x` and send it through the same block `times` times in the order *after*; then start from `x` again and do the same in the order *before*. Return the two final tables in this order, each of shape `(T, d)`. Do not change the inputs.

The program around your function reads the cases and prints the results.
