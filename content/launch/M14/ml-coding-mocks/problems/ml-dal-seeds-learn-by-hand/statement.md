**Interviewer:** "A mill mixes several kinds of dal, and a small network should sort the seeds again. Train it for me from given starting weights. Work out the slopes yourself; no library that finds them for you."

$X$ holds `n` seeds with `d` measurements each, and `y` holds the kind of each seed, from 0 to `c - 1`. The network has one hidden layer with `h` numbers:

$$H = \tanh(X W_1 + b_1), \quad S = H W_2 + b_2, \quad P_{ij} = \frac{\exp(S_{ij})}{\sum_{k} \exp(S_{ik})}$$

$b_1$ and $b_2$ are added to every row. The loss, with the natural log, is

$$J = -\frac{1}{n} \sum_{i=1}^{n} \log P_{i, y_i} + \frac{\lambda}{2} \left( \|W_1\|^2 + \|W_2\|^2 \right)$$

Here $\|W\|^2$ is the sum of the squares of all numbers in $W$. The two rows $b_1$ and $b_2$ are not in the penalty.

One **step** uses all `n` seeds. It works out the slopes of $J$ for all four arrays at the present weights, and then moves all four at once: each array becomes itself minus `rate` times its slopes.

**Write `train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps)`.** Return two things:

1. an array of `steps + 1` losses $J$: before the first step, after step 1, and so on up to after the last step;
2. the share of the `n` seeds that are sorted right after the last step. The network picks the kind with the largest score in $S$. Scores at most $10^{-7}$ below the largest count as equal to it, and among equal ones the smallest kind is picked.

Do not change the inputs. "Some of my starting weights are large. I do not want to see `nan` or `inf`."
