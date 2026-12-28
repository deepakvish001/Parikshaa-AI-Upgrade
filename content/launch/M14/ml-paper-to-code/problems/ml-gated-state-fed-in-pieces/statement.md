Rebuild the block below from its text, so that it can also read a sequence piece by piece.

### Setup

The input is a sequence of rows $X_t$ with $D$ numbers, $t = 1, 2, \dots$. Inside, the block works with $E$ channels, and each channel has a memory of $N$ numbers. All weights are given. A row times a matrix is written $X_t W$.

Two functions act on single numbers: $\text{silu}(x) = x / (1 + \exp(-x))$ and $\text{softplus}(x) = \log(1 + \exp(x))$, with the natural log.

### Method

**Two branches.** The row $X_t W_{in}$ has $2E$ numbers. The first $E$ are the main branch $a_t$, the last $E$ are the gate branch $g_t$.

**Short look back.** Each channel $e$ is mixed with its own last $K$ values and with no other channel:

$$x_{t,e} = \text{silu}(f_e + \sum_{j=1}^{K} F_{e,j} \cdot a_{t-K+j,e})$$

The last weight, $j = K$, meets the current value. Values from before the start of the sequence are 0.

**The input chooses.** The row $x_t W_x$ has $Q + 2N$ numbers: first $q_t$ ($Q$ numbers), then $B_t$ ($N$), then $C_t$ ($N$). The step size of each channel is

$$\Delta_t = \text{softplus}(q_t W_\Delta + w)$$

A long step lets the memory forget more and write more; a short step lets it skip the input.

**Memory.** The decay rates are $A_{e,n} = -\exp(G_{e,n})$, always negative. For the decay we use the exact zero-order hold over a step of length $\Delta_{t,e}$; for the input we use the simplified form, the step times $B$, and not the exact one:

$$\bar{A}_{t,e,n} = \exp(\Delta_{t,e} \cdot A_{e,n})$$

$$\bar{B}_{t,e,n} = \Delta_{t,e} \cdot B_{t,n}$$

$$h_{t,e,n} = \bar{A}_{t,e,n} \cdot h_{t-1,e,n} + \bar{B}_{t,e,n} \cdot x_{t,e}$$

$$y_{t,e} = \sum_{n=1}^{N} C_{t,n} \cdot h_{t,e,n} + s_e \cdot x_{t,e}$$

The memory starts as $h_0 = 0$. The last term is a direct way past the memory.

**Gate and output.** The output row is $O_t = (y_t \odot \text{silu}(g_t)) W_{out}$, where $\odot$ multiplies entry by entry.

**Pieces.** The sequence arrives in pieces of given lengths, some as short as one row. The outputs must be the same as if the whole sequence had come at once, so what the block still needs is handed from piece to piece.

### What is reported

After each piece: the mean of $\Delta_{t,e}$ over the rows and channels of this piece; the size of the memory, which is the root of the sum of the squares of all $h_{t,e,n}$ at the last row $t$ of the piece; and that row's output $O_t$.

### Your task

**Write three functions:**

- `look_back(a, tail, F, f)` returns $x$ for the rows of `a`, and the new tail. `tail` holds the $K - 1$ rows of the main branch just before `a`, oldest first (it has no rows when $K = 1$).
- `scan(x, h, p)` runs the memory over the rows of `x` from the old `h` of shape `(E, N)`; it returns $y$, the new `h` and all $\Delta$.
- `block(X, state, p)` uses both; `state` is the pair `(tail, h)`. It returns the outputs, the new state and all $\Delta$.

`p` is a dictionary with the weights `Win`, `F`, `f`, `Wx`, `Wd`, `w`, `G`, `s` and `Wout`. The program around the functions reads the cases, starts with a state of zeros and prints the report.
