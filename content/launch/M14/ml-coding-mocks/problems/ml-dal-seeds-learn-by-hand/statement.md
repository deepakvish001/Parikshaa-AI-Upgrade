Train a one-hidden-layer classifier by following the gradients, working out the gradients yourself (no autograd library).

**Write `train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps)`.** `x` holds `n` seeds with `d` measurements; `y` their kinds, 0 to `c - 1`. There are `h` hidden numbers.

$$H = \tanh(X W_1 + b_1), \quad S = H W_2 + b_2, \quad P_{ij} = \frac{\exp(S_{ij})}{\sum_{k} \exp(S_{ik})}$$

$b_1$, $b_2$ are added to every row. With natural log:

$$J = -\frac{1}{n} \sum_{i=1}^{n} \log P_{i, y_i} + \frac{\lambda}{2} \left( \|W_1\|^2 + \|W_2\|^2 \right)$$

$\|W\|^2$ is the sum of squares of all numbers in $W$; $b_1$, $b_2$ are not penalised.

One **step** uses all `n` seeds: compute the gradients of $J$ for all four arrays at the present weights, then update all four at once: array minus `rate` times its gradient.

**Return two things:**

1. an array of `steps + 1` losses: before the first step, after step 1, and so on;
2. the share of seeds sorted right after the last step. Pick the largest score in $S$; scores at most $10^{-7}$ below the largest are equal, and the smallest kind is picked.

Some starting weights are large: no `nan` or `inf`. Do not change the inputs.
