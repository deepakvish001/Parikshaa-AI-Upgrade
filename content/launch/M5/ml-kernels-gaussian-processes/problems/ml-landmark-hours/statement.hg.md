20000 tak hourly readings par sirf `m` **landmark** ghanton $z_1, \dots, z_m$ se Gaussian process fit karo. Ghanton ke har jode ki table ko 3.2 GB chahiye, jo hamare 256 MB se zyada hai.

Do ghanton ka kernel hai

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

$M$ landmarks ke beech $k$ ka `m` by `m` matrix hai, aur $k_a$ ghante $a$ aur har landmark ke beech $k$ ka vector. Do ghanton ka covariance isse badal diya jaata hai:

$$q(a, b) = k_a^\top M^{-1} k_b$$

Model: ghanton $t$ ki readings $y$ jointly normal hain, mean 0 aur covariance $C = Q + v I$, jahan $Q$ readings ke ghanton ke beech $q$ ki `n` by `n` table hai, $v$ reading error ka variance, aur $I$ identity matrix. Naye ghante $x$ ke asli temperature ka mean 0, reading $i$ ke saath covariance $q(x, t_i)$, aur uska **poora** variance $k(x, x) = s$ hai. Sab kuch jointly normal hai.

**`landmark_gp(t, y, z, new, s, ell, v)` likho.** `t` aur `y` ki lambai `n`, `z` ki `m`, `new` ki `r`. **Teen cheezein return karo:**

1. readings ki density ka natural logarithm, $-\frac{1}{2} y^\top C^{-1} y - \frac{1}{2} \log \det C - \frac{n}{2} \log(2 \pi)$;
2. readings diye hon to har naye ghante par asli temperature ka mean;
3. readings diye hon to har naye ghante par uska variance.

Landmarks kam se kam $0.8 \ell$ door hain, isliye $M$ par kaam karna safe hai aur uski diagonal mein kuch nahi jodte. Inputs mat badalna.
