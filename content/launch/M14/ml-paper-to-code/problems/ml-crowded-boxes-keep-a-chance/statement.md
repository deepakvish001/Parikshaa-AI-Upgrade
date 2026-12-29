Implement Matrix NMS: lower every mask's score at most once, all together, with no slow pixel loops.

**Write three functions:**

- `mask_scores(digits, p, cut)`: `digits` `(n, P)` (digits 0 to 9), `p` `(n,)`. Return Boolean masks `(n, P)` and scores `(n,)`.
- `overlap_table(masks)`: `masks` `(m, P)`, no empty row. Return overlaps of all pairs `(m, m)`.
- `decay(o, classes, kernel, sigma)`: masks already in order; `o` `(m, m)`, `classes` `(m,)`, `m` may be 0. Return $c$ and $d$, each `(m,)`.

A mask is the pixels with digit at least `cut`. With $m_r$ its size and $D_r$ the digit sum on it:

$$s_r = p_r \cdot \frac{D_r}{9 \cdot m_r}$$

Empty mask: score 0, dropped.

**Order:** by score, highest first; tie: smaller candidate number. "Before $j$" means an earlier place **and the same class**. $o_{ij}$ = shared pixels / pixels in either. $c_j$ = the largest $o_{ij}$ over $i$ before $j$ (0 if none).

**Decay:** $f(o) = 1 - o$ (`linear`) or $\exp(-o^2 / \sigma)$ (`gauss`):

$$d_j = \min_i \frac{f(o_{ij})}{f(c_i)}$$

over $i$ before $j$. A mask $i$ with $c_i = 1$ (exact copy) has no vote. No voters: $d_j = 1$. Decays never change the order or overlaps.

New score $s_j \cdot d_j$; drop those below `floor`; sort again (tie: smaller number); keep the first `keep`. Do not change the inputs.
