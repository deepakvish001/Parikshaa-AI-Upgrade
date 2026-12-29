Train a linear SVM without bias by dual coordinate ascent, and report how far from the best it still is.

A row $x$ has label $y$: `1` for a leak, `-1` for a sound pipe. Each row's price $C_i$ is `cap_leak` for a leak row and `cap_sound` for others. We want a **small**

$$P(w) = \frac{1}{2}\,\|w\|^2 + \sum_{i=1}^{n} C_i \max(0,\ 1 - y_i\,(w \cdot x_i))$$

The second (dual) problem has one $a_i$ per row, $0 \le a_i \le C_i$, and wants a **large**

$$D(a) = \sum_{i=1}^{n} a_i - \frac{1}{2}\,\|w(a)\|^2 \quad \text{with} \quad w(a) = \sum_{i=1}^{n} a_i\, y_i\, x_i$$

$D(a)$ is never above $P(w)$, so their distance tells how much can still be won.

All $a_i$ start at 0. Make `K` **sweeps**. A sweep visits each row once and moves only $a_i$ to the value from 0 to $C_i$ that makes $D$ **as large as possible while all others stay**; the next row already sees this change. Sweeps 1, 3, 5, … go first to last; sweeps 2, 4, 6, … last to first.

After each sweep take $w = w(a)$ and report $P(w)$, $D(a)$ and the **gap**: the smallest $P$ reported so far (this sweep too) minus this sweep's $D$.

**Write `climb(X, y, cap_leak, cap_sound, K)`.** `X` has shape `(n, d)`, `y` shape `(n,)`. **Return an array of shape `(K, 3)`** with $P$, $D$ and the gap of each sweep, **and the last $w$**. A row can be all zeros: then $D$ is largest at $a_i = C_i$. Do not change the inputs.
