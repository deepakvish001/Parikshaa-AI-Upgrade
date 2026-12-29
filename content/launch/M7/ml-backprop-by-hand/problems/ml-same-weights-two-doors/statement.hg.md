Jab **ek hi** layer do inputs padhti hai, tab loss aur gradient nikaalo.

`A` aur `B` ka shape `(n, d)` (dono ki row `i` ek jodi), `W` `(d, m)`, `b` `(m,)`:

$$U = \tanh(A W + b), \quad V = \tanh(B W + b)$$

$q_i$ `m` outputs par $(U_{ij} - V_{ij})^2$ ka jod. `pull` `(n,)` mein $s_i$, ek hi insaan ke liye positive aur alag ke liye negative. Loss hai

$$L = \frac{1}{n} \sum_{i=1}^{n} s_i \cdot q_i$$

$\tanh(z)$ ka slope $1 - \tanh(z)^2$ hai.

**`shared_step(A, B, W, b, pull)` likho.** **Loss $L$, `(d, m)` shape ka gradient `dW` aur `(m,)` shape ka gradient `db` return karo**. Inputs mat badalna.
