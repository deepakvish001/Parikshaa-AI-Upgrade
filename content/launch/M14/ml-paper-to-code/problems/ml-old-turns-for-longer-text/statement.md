Below is a method section written for this problem. **Build the attention layer from it.**

### Setup

An attention head reads vectors of even length $d$. Their numbers stand in pairs: pair $j$ is made of the numbers $2j$ and $2j + 1$, for $j = 0, \dots, d/2 - 1$. A token at position $p$ has pair $j$ of its query and of its key turned by the angle $p \cdot \theta_j$, where $\theta_j = \text{base}^{-2j/d}$ and turning by an angle $\varphi$ means

$$(x, y) \rightarrow (x \cos\varphi - y \sin\varphi,\ x \sin\varphi + y \cos\varphi)$$

The model was trained on texts of $L$ tokens. Now it must read texts of $N$ tokens, without new training. The stretch is $s = \max(1, N / L)$.

### Method

**New speeds.** The wavelength of pair $j$ is $\lambda_j = 2\pi / \theta_j$, the number of positions in one full turn. In training the pair made $r_j = L / \lambda_j$ turns over a text. A ramp in $r_j$ says how much of the old speed is kept:

$$\gamma_j = \frac{r_j - \alpha}{\beta - \alpha}, \quad \text{cut to the range 0 to 1}$$

The new speed blends the old speed with the speed made $s$ times slower:

$$\theta'_j = (1 - \gamma_j) \frac{\theta_j}{s} + \gamma_j \theta_j$$

**Sharper scores.** Over a longer text the softmax spreads out. Against this, every query vector **and** every key vector is multiplied, after turning, by

$$c = 0.1 \ln(s) + 1$$

**Attention.** The score of query $i$ and key $j$ is the dot product of these two vectors divided by $\sqrt{d}$. Token $i$ sees itself and the tokens before it, never later ones. The weights $a_{ij}$ are the softmax of its scores over the tokens it sees, and its output is $\sum_j a_{ij} v_j$. The value vectors $v_j$ are neither turned nor scaled.

### What is reported

- For every pair its **wave stretch** $\lambda'_j / \lambda_j$, where $\lambda'_j = 2\pi / \theta'_j$ is the new wavelength.
- The factor $c$, and the **mean entropy**: the mean over all tokens $i$ of $-\sum_j a_{ij} \ln a_{ij}$, with $0 \cdot \ln 0 = 0$.
- The output of every token.

**Write three functions:**

- `new_speeds(d, L, N, base, alpha, beta)`: return the array of the $d/2$ speeds $\theta'_j$ and the number $c$.
- `turn(x, pos, speeds)`: `x` has shape `(n, d)` and `pos` shape `(n,)`. Return the turned rows, shape `(n, d)`.
- `attend(Q, K, V, pos, speeds, c)`: return the weights, shape `(n, n)` with 0 for tokens that are not seen, and the outputs, shape `(n, m)`.

Do not change the inputs. Scores can be large, so a plain `exp` may overflow. The program around your functions reads the cases, works out the wave stretch and the entropy from your results and prints them.
