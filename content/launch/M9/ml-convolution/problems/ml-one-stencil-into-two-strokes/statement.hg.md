Kernel ko sabse paas wale **separable** (rank one) kernel se badlo aur uske saath convolve karo.

**Pure** kernel $P_{ij} = c_i \cdot r_j$ hai, $c$ mein `kh` numbers aur $r$ mein `kw`. Kernel $K$ ko $P$ se badalne ka error hai

$$E = \sqrt{\sum_{i,j} (K_{ij} - P_{ij})^2}$$

**`two_strokes(kernel, image)` likho.** `kernel` `(kh, kw)` aur `image` `(H, W)` integer arrays hain. Return karo:

- `pure`: $K$ khud pure ho to `True` (sabse chhota mumkin $E$ 0 hai; `0.000001` se kam ko 0 maano);
- `error`: sabse chhota mumkin $E$;
- `out`: float array `(H - kh + 1, W - kw + 1)`, **sabse paas wale pure kernel** $P$ ($K$ nahi) ko image par slide karke: padding nahi, stride 1, palte bina; har value products ka sum.

Har case mein theek ek $P$ sabse paas hai. Zeros wala kernel pure hai, $P = 0$. Inputs ko mat badalna.
