A program trains a classifier by changing **two multipliers at a time**. Row $k$ has a label $y_k$ (1 or -1) and a multiplier $\alpha_k$ with $0 \le \alpha_k \le C$. The table $K$ says how alike two rows are; it is symmetric, but a person filled it in, so it need not come from real dot products. The program wants a large

$$D(\alpha) = \sum_{k} \alpha_k - \frac{1}{2}\sum_{k}\sum_{m} \alpha_k\,\alpha_m\,y_k\,y_m\,K_{km}$$

The training was stopped in the middle. You get the multipliers and the bias $b$ of that moment and a list of pairs. For each pair $(i, j)$, in order:

1. Take the errors $E_k = \sum_m \alpha_m\,y_m\,K_{mk} + b - y_k$ for $k = i$ and $k = j$, with the values of this moment.
2. Move $\alpha_j$, and move $\alpha_i$ with it so that $y_i \alpha_i + y_j \alpha_j$ **stays as it is**. Both must stay between 0 and $C$. This leaves $\alpha_j$ an interval from $L$ to $H$.
3. Along this interval $D$ is a curve in $\alpha_j$ with bend $\eta = K_{ii} + K_{jj} - 2K_{ij}$. When $\alpha_j$ changes by $s$, $D$ changes by

$$G(s) = y_j\,(E_i - E_j)\,s - \frac{\eta}{2}\,s^2$$

- If $\eta > 10^{-9}$, take the place in the interval where $D$ is largest.
- If not, the best place is one of the two ends. Take $H$ if its $G$ is larger than that of $L$ by more than $10^{-9}$, else take $L$. But if the $G$ of the chosen end is not above $10^{-9}$, do not move.
4. If $\alpha_j$ would change by less than $10^{-9}$, the pair is **skipped**: nothing changes, $b$ too. Otherwise the pair counts as a move, and $b$ is set anew. With the changes $\Delta_i$ and $\Delta_j$ of the two multipliers:

$$b_i = b - E_i - y_i \Delta_i K_{ii} - y_j \Delta_j K_{ij}$$

$$b_j = b - E_j - y_i \Delta_i K_{ij} - y_j \Delta_j K_{jj}$$

The new $b$ is $b_i$ if the new $\alpha_i$ is **inside** (more than $10^{-9}$ away from 0 and from $C$); else $b_j$ if the new $\alpha_j$ is inside; else the mean of $b_i$ and $b_j$.

**Write `run_pairs(K, y, C, alpha, b, pairs)`.** `K` has shape `(n, n)`, `y` and `alpha` have shape `(n,)`, and `pairs` is an integer array of shape `(q, 2)` with rows `i, j`, counted from 0. Return the last multipliers, the last `b` and the number of moves. Do not change the inputs.
