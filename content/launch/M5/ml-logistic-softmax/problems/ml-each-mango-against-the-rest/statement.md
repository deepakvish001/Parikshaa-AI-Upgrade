Sort mangoes into `K` kinds, numbered 1 to `K`, with one yes/no logistic model for **each** kind $k$: is it kind $k$ or any other?

Model $k$ has its own base $b_k$ and weights $w_{k1}, \dots, w_{kd}$. For a mango with clues $x$:

$$s_k(x) = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k(x) = \frac{1}{1 + e^{-s_k(x)}}$$

**Learning.** All bases and weights start at 0. Every model does `steps` steps, each using all `n` mangoes, with $y_{ik} = 1$ when mango $i$ is of kind $k$ and $y_{ik} = 0$ when not:

$$b_k^{\text{new}} = b_k - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}), \quad w_{kj}^{\text{new}} = w_{kj} - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}) \, x_{ij}$$

where $x_{ij}$ is clue $j$ of mango $i$, $r$ is `rate`, and all chances of a step are worked out before anything changes.

**Answering.** For each of the `m` new mangoes take the **best score**, the largest of its $K$ scores.

- If it is below 0, every model says no, and the answer is `0`: unknown.
- Otherwise the answer is the kind with the best score. Scores less than `0.000000001` below the best count as equal to it, and then the **smallest** kind number wins.

A kind may have no noted mango; it still has its model.

**Write `sort_mangoes(X, kind, K, steps, rate, X_new)`.** `X` has shape `(n, d)`, `kind` has shape `(n,)` with whole numbers from 1 to `K`, and `X_new` has shape `(m, d)`. **Return two arrays** of length `m`: the answers and the best scores. Do not change the inputs.
