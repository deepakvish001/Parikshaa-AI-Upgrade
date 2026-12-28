A packing shed in Ratnagiri gets mangoes of `K` kinds, numbered 1 to `K`. For `n` mangoes a worker noted `d` clues and the kind. The machine at the belt can answer only yes or no. So it learns one small yes/no model for **each** kind $k$: is this mango of kind $k$, or of any other kind?

Model $k$ has its own base $b_k$ and weights $w_{k1}, \dots, w_{kd}$. Its **score** for a mango with the clues $x$ and its chance of a yes are

$$s_k(x) = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k(x) = \frac{1}{1 + e^{-s_k(x)}}$$

**Learning.** All bases and weights start at 0. Then every model does `steps` steps. In one step it uses all `n` mangoes, with $y_{ik} = 1$ when mango $i$ is of kind $k$ and $y_{ik} = 0$ when not:

$$b_k^{\text{new}} = b_k - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}), \quad w_{kj}^{\text{new}} = w_{kj} - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}) \, x_{ij}$$

where $x_{ij}$ is clue $j$ of mango $i$, $r$ is `rate`, and all chances of a step are worked out before anything changes.

**Answering.** For each of the `m` new mangoes take the **best score**, the largest of its $K$ scores.

- If the best score is below 0, every model says no, and the answer is `0`: unknown.
- If not, the answer is the kind with the best score. Scores that are less than `0.000000001` below the best one count as equal to it, and among equal ones the **smallest** kind number wins.

It can happen that nobody noted a mango of some kind. That kind still has its model.

**Write `sort_mangoes(X, kind, K, steps, rate, X_new)`.** `X` has shape `(n, d)`, `kind` has shape `(n,)` with whole numbers from 1 to `K`, and `X_new` has shape `(m, d)`. Return two arrays of length `m`: the answers and the best scores. Do not change the inputs.

The program around your function reads the cases and prints the results.
