Sequential Minimal Optimisation ke steps chalao: dual bada karne ke liye **ek baar mein do multipliers** badlo.

Row $k$ ka label $y_k$ (1 ya -1) aur multiplier $\alpha_k$ hai, $0 \le \alpha_k \le C$. Symmetric table $K$ batati hai do rows kitni ek jaisi hain; ye kisi insaan ne bhari hai, isliye asli dot products se aana zaroori nahi.

$$D(\alpha) = \sum_{k} \alpha_k - \frac{1}{2}\sum_{k}\sum_{m} \alpha_k\,\alpha_m\,y_k\,y_m\,K_{km}$$

Tumhe multipliers, bias $b$ aur pairs ki list milti hai. Har pair $(i, j)$ ke liye, kram mein:

1. Abhi ki values se $k = i, j$ ke errors $E_k = \sum_m \alpha_m\,y_m\,K_{mk} + b - y_k$ nikaalo.
2. $\alpha_j$ hilao, aur uske saath $\alpha_i$, taaki $y_i \alpha_i + y_j \alpha_j$ **waisa hi rahe**, dono 0 aur $C$ ke beech. Isse $\alpha_j$ ke paas $L$ se $H$ ka interval bachta hai.
3. Is par, bend $\eta = K_{ii} + K_{jj} - 2K_{ij}$ ke saath, $\alpha_j$ ko $s$ badalne par $D$ itna badalta hai:

$$G(s) = y_j\,(E_i - E_j)\,s - \frac{\eta}{2}\,s^2$$

- $\eta > 10^{-9}$ ho to interval mein wo jagah lo jahan $D$ sabse bada ho.
- Warna best jagah koi ek sira hai. $H$ lo agar uska $G$ $L$ ke $G$ se $10^{-9}$ se zyada bada ho, warna $L$. Par chune sire ka $G$ $10^{-9}$ se upar na ho to mat hilo.

4. $\alpha_j$ $10^{-9}$ se kam badalta ho to pair **skip**: kuch nahi badalta, $b$ bhi. Warna ye move gina jaata hai aur, badlaav $\Delta_i$, $\Delta_j$ ke saath:

$$b_i = b - E_i - y_i \Delta_i K_{ii} - y_j \Delta_j K_{ij}$$

$$b_j = b - E_j - y_i \Delta_i K_{ij} - y_j \Delta_j K_{jj}$$

Naya $b$: $b_i$ agar naya $\alpha_i$ **andar** ho (0 aur $C$ se $10^{-9}$ se zyada door); warna $b_j$ agar naya $\alpha_j$ andar ho; warna $b_i$ aur $b_j$ ka mean.

**`run_pairs(K, y, C, alpha, b, pairs)` likho.** `K` ka shape `(n, n)`, `y` aur `alpha` ka `(n,)`, `pairs` `(q, 2)` shape ka integer array hai jisme rows `i, j`, 0 se. **Aakhri multipliers, aakhri `b` aur moves ki ginti return karo.** Inputs mat badalna.
