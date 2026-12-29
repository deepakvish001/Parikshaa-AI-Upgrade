Mixture par ek bell curve fit karo, forward KL (formula se) aur reverse KL (diye candidates me best) ke hisaab se.

Town $k$ me $g_k$ listeners hain, centre $c_k$ aur standard deviation $r_k$ wale normal. $w_k = g_k / \sum_j g_j$ aur

$$N(x; m, s) = \frac{1}{s \sqrt{2 \pi}} \exp\left( -\frac{(x - m)^2}{2 s^2} \right)$$

lekar density $p(x) = \sum_k w_k \cdot N(x; c_k, r_k)$. $q(x) = N(x; m, s)$ ke liye, natural log:

$$A(m, s) = \int p(x) \cdot \log \frac{p(x)}{q(x)} \, dx$$

$$B(m, s) = \int q(x) \cdot \log \frac{q(x)}{p(x)} \, dx$$

1. **Saare** reals par $A$ sabse chhota karne wale $m$, $s > 0$, kaagaz par nikale formula se.
2. `C` di hui curves $(m_j, s_j)$ me sabse chhota $B$ dhundo, 1201 jagahon par approximate: $z_i = -6 + i / 100$ ($i = 0, \dots, 1200$), weights $v_i \propto \exp(-z_i^2 / 2)$ jinka jod 1, $x_i = m + s \cdot z_i$:

$$B(m, s) \approx \sum_i v_i \cdot \log \frac{q(x_i)}{p(x_i)}$$

**`fit_hill(people, centre, spread, m, s)` likho.** Pehle teen lambai `K` ke 1-D float arrays, aakhri do lambai `C` ke.

**`best_m, best_s, j, gap` return karo:** part 1 ka jawab, best curve ka index (0 se) aur uska $B$. Sabse chhote $B$ se `0.000000001` ke andar wali curves tie: sabse chhota index. Starter me `Z` aur `V` hain. Aas paas ka program cases padhta hai aur results print karta hai.
