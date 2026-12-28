Rebuild the two losses below from their text, with their gradients. One setting must work for rewards of 0.01 and of 10,000.

### Setup

A world model dreams $B$ sequences of $H$ steps. For each dream and each step $t = 0, \dots, H - 1$ it gives a squashed reward $m_t$ and a continue logit $e_t$. The critic gives $K$ logits for each of the $H + 1$ states $t = 0, \dots, H$. The actor gives $A$ logits for each step $t < H$, and $a_t$ is the action that was taken. Logs are natural. $\text{softmax}(l)_k = \exp(l_k) / \sum_j \exp(l_j)$.

### Method

**Squashing.** Two functions undo each other, and keep the sign:

$$\text{symlog}(x) = \text{sign}(x) \cdot \log(|x| + 1)$$

$$\text{symexp}(x) = \text{sign}(x) \cdot (\exp(|x|) - 1)$$

The reward is $r_t = \text{symexp}(m_t)$, and the chance to go on is $c_t = 1 / (1 + \exp(-e_t))$.

**Grid.** The critic answers on $K$ bins that lie close together near 0 and far apart outside. For $k = 0, \dots, K - 1$:

$$b_k = \text{symexp}(-Z + \frac{2 Z \cdot k}{K - 1})$$

The value of a state is the mean bin, $v_t = \sum_k q_{t,k} \cdot b_k$, where $q_t$ is the softmax of its $K$ logits.

**Returns.** From the end of the dream backwards, with $R_H = v_H$:

$$R_t = r_t + \gamma \cdot c_t \cdot ((1 - \lambda) \cdot v_{t+1} + \lambda \cdot R_{t+1})$$

**Critic loss.** A number $y$ becomes a target $h(y)$ of $K$ weights. If $b_k \le y < b_{k+1}$, then bin $k$ gets $(b_{k+1} - y) / (b_{k+1} - b_k)$, bin $k + 1$ gets the rest up to 1, and all others get 0. Below the first bin all weight goes to the first bin; at the last bin or above, all goes to the last. The loss is the mean over all $B \cdot H$ steps $t < H$:

$$C = -\frac{1}{B H} \cdot \sum \sum_k h(R_t)_k \cdot \log q_{t,k}$$

**Return scale.** Take all $B \cdot H$ returns $R_t$, $t < H$, of this update together. Let $P$ be their 95th percentile minus their 5th. A percentile $p$ of $n$ sorted numbers sits at place $p / 100 \cdot (n - 1)$, counted from 0, with a straight line between neighbours. The scale is a decaying average over the updates $u = 1, 2, \dots$, starting from $S_0 = 0$ and with no correction for that start:

$$S_u = \delta \cdot S_{u-1} + (1 - \delta) \cdot P$$

**Actor loss.** With $\pi_t$ the softmax of the actor's logits and the new $S_u$:

$$J = -\frac{1}{B H} \cdot \sum (\frac{R_t - v_t}{\max(1, S_u)} \cdot \log \pi_t(a_t) + \eta \cdot E_t)$$

Here $E_t = -\sum_a \pi_t(a) \cdot \log \pi_t(a)$ is the entropy. Small returns are never blown up, because the divisor is at least 1.

**Gradients.** In both losses $R_t$, $v_t$ and $S_u$ of the formulas above, and so the targets $h(R_t)$, count as constants. $C$ is differentiated through $\log q$ only, $J$ through $\log \pi$ and $E$ only.

### What is reported

For every update: $S_u$; the mean of $\text{symlog}(R_t)$ over the same $B \cdot H$ steps; $C$; $J$; the size of the gradient of $C$ with respect to all critic logits; the size of the gradient of $J$ with respect to all actor logits. The size is the root of the sum of squares. Then the returns $R_0, \dots, R_{H-1}$ of the first dream.

### Your task

**Write five functions:**

- `symlog(x)` and `symexp(x)`, for arrays of any shape.
- `two_hot(y, bins)` returns $h(y)$ along a new last axis.
- `returns(r, c, v, gamma, lam)` gets arrays `(B, H)`, `(B, H)` and `(B, H + 1)` and returns $R_t$ for $t < H$.
- `update(S, m, e, critic, actor, action, bins, gamma, lam, decay, eta)` returns the six numbers and all returns, using the others. `S` is the old scale, `critic` has the shape `(B, H + 1, K)` and `actor` the shape `(B, H, A)`.

The program around them builds the bins with your `symexp`, keeps `S` between the updates and prints the report.
