Prioritised replay simulate karo: jin orders ka andaza kharab tha unhe zyada baar chuno, weight do, aur unke errors update karo.

**`replay_rounds(errors, alpha, beta, eps, u, fresh)` likho.** `errors` length `n` hai: har order ka pichhla error $e_i$ (guess minus sach), orders 0 se numbered. `u` aur `fresh` ka shape `(R, k)` hai, har round ki ek row.

**Priority** aur chance:

$$p_i = (|e_i| + \varepsilon)^{\alpha}, \quad P_i = \frac{p_i}{S}, \quad S = \sum_i p_i$$

**Picking.** Priorities ko 0 se $S$ tak ek line par rakho, order 0 pehle. `k` barabar tukde karo aur har tukde se ek mark lo, $j = 0, 1, \dots, k - 1$ ke liye:

$$m_j = (j + u_j) \cdot \frac{S}{k}$$

Pick wo pehla order hai jiska running sum $p_0 + \dots + p_i$, $m_j$ se **bada** ho. Ek order do baar chuna ja sakta hai.

**Weights.** Pick $j$, order $i$, ko milta hai

$$w_j = \frac{(n \, P_i)^{-\beta}}{\text{largest such value among the k picks of this round}}$$

**Round ke baad**, `fresh[r, j]` round $r$ mein mark $j$ se chune order ka naya error banta hai. Koi order ek se zyada baar chuna gaya ho to **aakhri** naya error rehta hai. Agla round nayi priorities use karta hai; round ke andar wo nahi badaltin.

**Picks (integers) aur weights return karo, dono `(R, k)`.** Inputs ko mat badalna.
