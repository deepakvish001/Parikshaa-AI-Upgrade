Run Sequential Minimal Optimisation steps: change **two multipliers at a time** to make the dual large.

Row $k$ has label $y_k$ (1 or -1) and multiplier $\alpha_k$, $0 \le \alpha_k \le C$. The symmetric table $K$ says how alike two rows are; a person filled it in, so it need not come from real dot products.

$$D(\alpha) = \sum_{k} \alpha_k - \frac{1}{2}\sum_{k}\sum_{m} \alpha_k\,\alpha_m\,y_k\,y_m\,K_{km}$$

You get the multipliers, the bias $b$ and a list of pairs. For each pair $(i, j)$, in order:

1. Take the errors $E_k = \sum_m \alpha_m\,y_m\,K_{mk} + b - y_k$ for $k = i, j$, with current values.
2. Move $\alpha_j$, and $\alpha_i$ with it so that $y_i \alpha_i + y_j \alpha_j$ **stays as it is**, both between 0 and $C$. This leaves $\alpha_j$ an interval from $L$ to $H$.
3. Along it, with bend $\eta = K_{ii} + K_{jj} - 2K_{ij}$, changing $\alpha_j$ by $s$ changes $D$ by

$$G(s) = y_j\,(E_i - E_j)\,s - \frac{\eta}{2}\,s^2$$

- If $\eta > 10^{-9}$, take the place in the interval where $D$ is largest.
- If not, the best place is one of the ends. Take $H$ if its $G$ is larger than that of $L$ by more than $10^{-9}$, else $L$. But if the $G$ of the chosen end is not above $10^{-9}$, do not move.

4. If $\alpha_j$ would change by less than $10^{-9}$, the pair is **skipped**: nothing changes, $b$ too. Otherwise it counts as a move and, with changes $\Delta_i$, $\Delta_j$:

$$b_i = b - E_i - y_i \Delta_i K_{ii} - y_j \Delta_j K_{ij}$$

$$b_j = b - E_j - y_i \Delta_i K_{ij} - y_j \Delta_j K_{jj}$$

The new $b$ is $b_i$ if the new $\alpha_i$ is **inside** (more than $10^{-9}$ from 0 and from $C$); else $b_j$ if the new $\alpha_j$ is inside; else the mean of $b_i$ and $b_j$.

**Write `run_pairs(K, y, C, alpha, b, pairs)`.** `K` has shape `(n, n)`, `y` and `alpha` shape `(n,)`, `pairs` is an integer array of shape `(q, 2)` with rows `i, j`, from 0. **Return the last multipliers, the last `b` and the number of moves.** Do not change the inputs.
