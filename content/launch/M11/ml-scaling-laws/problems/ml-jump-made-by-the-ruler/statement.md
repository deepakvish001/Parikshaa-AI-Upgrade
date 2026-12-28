A team wants money for a bigger model: "At this size it suddenly learned to solve sums!" But the same runs also give a second number, the share of single **tokens** the model gets right, and that one grows smoothly.

The model was trained at `n` sizes $N_1 < N_2 < \ldots < N_n$. At size $N_i$ a token is right with probability $p_i$. An answer of $k$ tokens counts only when **all** its tokens are right, and we take them as independent:

$$A_k(i) = p_i^{\,k}$$

For each answer length $k$ in a list, work out two numbers.

**1. The jump.** The largest rise between two neighbouring sizes, as a share of the whole rise:

$$J_k = \frac{\max_{i < n} \left( A_k(i+1) - A_k(i) \right)}{A_k(n) - A_k(1)}$$

A value near 1 means that almost everything seems to happen in one step.

**2. The crossing.** The place where $A_k$ first reaches the mark $c$, on the axis $x = \log_{10} N$. Between two neighbouring sizes, $A_k$ is taken as a straight line in $x$. If $A_k(1) \ge c$, the crossing is $x_1$. If even $A_k(n) < c$, it is `-1`.

**Write `measure_the_jump(sizes, right, lengths, mark)`.** The first three are 1-D arrays of lengths `n`, `n` and `m`, and `mark` is $c$. Return two arrays of length `m`: the jumps and the crossings. Do not change the inputs.

Take care: for a long answer every $A_k(i)$ can be far too small for a float, yet the jump $J_k$ is still an ordinary number.
