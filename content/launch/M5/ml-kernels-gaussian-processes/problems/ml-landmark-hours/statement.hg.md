Ek weather station ke paas `n` ghanton ki readings hain, 20000 tak. Ghanton ke saare jodon ki table ko 3.2 GB chahiye, hamare 256 MB se zyada. Isliye ghante aapas mein sirf `m` chune hue **landmark** ghanton $z_1, \dots, z_m$ ke zariye baat kar sakte hain.

Do ghanton ka kernel hai

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

$M$ landmarks ke beech $k$ ki `m` by `m` matrix hai, aur $k_a$ ghante $a$ aur har landmark ke beech $k$ ka vector hai. Do ghanton ke covariance ki jagah ye aata hai:

$$q(a, b) = k_a^\top M^{-1} k_b$$

Model ye hai: ghanton $t$ ki readings $y$ jointly normal hain, mean 0 aur covariance $C = Q + v I$. Yahan $Q$ readings ke ghanton ke beech $q$ ki `n` by `n` table hai, $v$ reading ke error ka variance hai, aur $I$ identity matrix hai. Naye ghante $x$ par asli temperature ka mean 0 hai, reading $i$ ke saath covariance $q(x, t_i)$, aur uska **poora** variance $k(x, x) = s$. Sab kuch jointly normal hai.

**`landmark_gp(t, y, z, new, s, ell, v)` likho.** `t` aur `y` ki length `n` hai, `z` ki `m`, `new` ki `r`. Teen cheezein return karo:

1. readings ki density ka natural logarithm, $-\frac{1}{2} y^\top C^{-1} y - \frac{1}{2} \log \det C - \frac{n}{2} \log(2 \pi)$;
2. readings jaanne ke baad har naye ghante par asli temperature ka mean;
3. readings jaanne ke baad har naye ghante par uska variance.

Landmarks kam se kam $0.8 \ell$ door hain, isliye $M$ ke saath kaam karna safe hai aur uske diagonal par kuch nahi jodna. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
