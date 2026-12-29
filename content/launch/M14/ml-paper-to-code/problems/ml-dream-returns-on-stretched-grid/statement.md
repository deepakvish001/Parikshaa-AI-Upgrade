Implement the Dreamer critic and actor losses with gradients, so one setting works for rewards of 0.01 and of 10,000.

**Write five functions:** `symlog(x)`, `symexp(x)` (any shape); `two_hot(y, bins)` returns $h(y)$ on a new last axis; `returns(r, c, v, gamma, lam)` with `(B, H)`, `(B, H)`, `(B, H + 1)` returns $R_t$, $t < H$; `update(S, m, e, critic, actor, action, bins, gamma, lam, decay, eta)` returns the six numbers and all returns (`critic` `(B, H + 1, K)`, `actor` `(B, H, A)`, `S` the old scale).

$$\text{symlog}(x) = \text{sign}(x) \cdot \log(|x| + 1)$$

$$\text{symexp}(x) = \text{sign}(x) \cdot (\exp(|x|) - 1)$$

For steps $t = 0, \dots, H - 1$: $r_t = \text{symexp}(m_t)$, $c_t = 1 / (1 + \exp(-e_t))$. Bins:

$$b_k = \text{symexp}(-Z + \frac{2 Z \cdot k}{K - 1})$$

$v_t = \sum_k q_{t,k} b_k$, $q_t$ = softmax of critic logits. With $R_H = v_H$:

$$R_t = r_t + \gamma \cdot c_t \cdot ((1 - \lambda) \cdot v_{t+1} + \lambda \cdot R_{t+1})$$

$h(y)$: for $b_k \le y < b_{k+1}$, bin $k$ gets $(b_{k+1} - y) / (b_{k+1} - b_k)$, bin $k + 1$ the rest; beyond the ends all to the end bin.

$$C = -\frac{1}{B H} \cdot \sum \sum_k h(R_t)_k \cdot \log q_{t,k}$$

$P$ = 95th minus 5th percentile of all $B \cdot H$ returns (place $p / 100 \cdot (n - 1)$ from 0, linear interpolation). $S_0 = 0$, over updates  = 1, 2, \dots$, no bias correction:

$$S_u = \delta \cdot S_{u-1} + (1 - \delta) \cdot P$$

With $\pi_t$ = softmax of actor logits, $E_t = -\sum_a \pi_t(a) \cdot \log \pi_t(a)$:

$$J = -\frac{1}{B H} \cdot \sum (\frac{R_t - v_t}{\max(1, S_u)} \cdot \log \pi_t(a_t) + \eta \cdot E_t)$$

$R_t$, $v_t$, $S_u$, $h(R_t)$ are constants: differentiate $C$ via $\log q$ only, $J$ via $\log \pi$ and $E$.

**Report per update:** $S_u$, mean $\text{symlog}(R_t)$, $C$, $J$, the L2 norms of the gradients of $C$ (all critic logits) and $J$ (all actor logits); then $R_0, \dots, R_{H-1}$ of the first dream.
