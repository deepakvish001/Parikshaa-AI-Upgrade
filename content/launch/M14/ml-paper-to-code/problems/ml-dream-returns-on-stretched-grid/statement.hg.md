Dreamer ke critic aur actor losses gradients ke saath banao, taaki ek hi setting 0.01 aur 10,000 dono rewards par chale.

**Paanch functions likho:** `symlog(x)`, `symexp(x)` (koi bhi shape); `two_hot(y, bins)` nayi last axis par $h(y)$; `returns(r, c, v, gamma, lam)` `(B, H)`, `(B, H)`, `(B, H + 1)` leta hai, $R_t$, $t < H$ deta hai; `update(S, m, e, critic, actor, action, bins, gamma, lam, decay, eta)` chhe numbers aur saare returns deta hai (`critic` `(B, H + 1, K)`, `actor` `(B, H, A)`, `S` purana scale).

$$\text{symlog}(x) = \text{sign}(x) \cdot \log(|x| + 1)$$

$$\text{symexp}(x) = \text{sign}(x) \cdot (\exp(|x|) - 1)$$

Steps $t = 0, \dots, H - 1$ ke liye: $r_t = \text{symexp}(m_t)$, $c_t = 1 / (1 + \exp(-e_t))$. Bins:

$$b_k = \text{symexp}(-Z + \frac{2 Z \cdot k}{K - 1})$$

$v_t = \sum_k q_{t,k} b_k$, $q_t$ = critic logits ka softmax. $R_H = v_H$ ke saath:

$$R_t = r_t + \gamma \cdot c_t \cdot ((1 - \lambda) \cdot v_{t+1} + \lambda \cdot R_{t+1})$$

$h(y)$: $b_k \le y < b_{k+1}$ par bin $k$ ko $(b_{k+1} - y) / (b_{k+1} - b_k)$, bin $k + 1$ ko baaki; siron ke bahar sab end bin ko.

$$C = -\frac{1}{B H} \cdot \sum \sum_k h(R_t)_k \cdot \log q_{t,k}$$

$P$ = saare $B \cdot H$ returns ka 95th minus 5th percentile (jagah $p / 100 \cdot (n - 1)$, 0 se, linear interpolation). $S_0 = 0$, updates  = 1, 2, \dots$ par, bina bias correction:

$$S_u = \delta \cdot S_{u-1} + (1 - \delta) \cdot P$$

$\pi_t$ = actor logits ka softmax, $E_t = -\sum_a \pi_t(a) \cdot \log \pi_t(a)$:

$$J = -\frac{1}{B H} \cdot \sum (\frac{R_t - v_t}{\max(1, S_u)} \cdot \log \pi_t(a_t) + \eta \cdot E_t)$$

$R_t$, $v_t$, $S_u$, $h(R_t)$ constants hain: $C$ ko sirf $\log q$ se, $J$ ko $\log \pi$ aur $E$ se differentiate karo.

**Har update ka report:** $S_u$, mean $\text{symlog}(R_t)$, $C$, $J$, $C$ ke gradient (saare critic logits) aur $J$ ke gradient (saare actor logits) ke L2 norms; phir pehle dream ke $R_0, \dots, R_{H-1}$.
