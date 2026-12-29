Matrix NMS banao: har mask ka score zyada se zyada ek baar, sab ek saath ghatao, bina slow pixel loops ke.

**Teen functions likho:**

- `mask_scores(digits, p, cut)`: `digits` `(n, P)` (digits 0 se 9), `p` `(n,)`. Boolean masks `(n, P)` aur scores `(n,)` return karo.
- `overlap_table(masks)`: `masks` `(m, P)`, koi khaali row nahi. Saare pairs ke overlaps `(m, m)` return karo.
- `decay(o, classes, kernel, sigma)`: masks pehle se order mein; `o` `(m, m)`, `classes` `(m,)`, `m` 0 ho sakta hai. $c$ aur $d$ return karo, har ek `(m,)`.

Mask wo pixels hain jinka digit kam se kam `cut` ho. Uska size $m_r$ aur us par digits ka jod $D_r$ ho to:

$$s_r = p_r \cdot \frac{D_r}{9 \cdot m_r}$$

Khaali mask: score 0, bahar.

**Order:** score se, bada pehle; tie: chhota candidate number. "$j$ se pehle" matlab pehle ki jagah **aur same class**. $o_{ij}$ = common pixels / kisi ek mein pixels. $c_j$ = $j$ se pehle wale $i$ par sabse bada $o_{ij}$ (koi na ho to 0).

**Decay:** $f(o) = 1 - o$ (`linear`) ya $\exp(-o^2 / \sigma)$ (`gauss`):

$$d_j = \min_i \frac{f(o_{ij})}{f(c_i)}$$

$j$ se pehle wale $i$ par. $c_i = 1$ (exact copy) wale mask $i$ ka vote nahi. Koi voter na ho to $d_j = 1$. Decays order ya overlaps kabhi nahi badalte.

Naya score $s_j \cdot d_j$; `floor` se neeche hata do; phir sort (tie: chhota number); pehle `keep` rakho. Inputs ko mat badalna.
