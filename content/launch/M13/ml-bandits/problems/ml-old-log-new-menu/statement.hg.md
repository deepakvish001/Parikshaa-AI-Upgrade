Purane random rule ke log se estimate karo ki `M` naye menus mein se har ek ko average kitne stars milte.

**`judge_menus(period, snack, p, stars, menus, guess)` likho.** Pehle chaar length `n` ke 1-D arrays hain: row $i$ mein period $x_i$, dikhaya snack $s_i$ (dono integers **0 se**), wo chance $p_i$ jisse purane rule ne use us period mein dikhaya, aur stars $r_i$. `menus` `(M, X, S)` hai: $\pi_m(s \mid x)$ menu $m$ ke period $x$ mein snack $s$ dikhane ka chance. `guess` `(X, S)` hai: $g(x, s)$, stars ka andaza jo galat bhi ho sakta hai.

Ek menu ke liye row $i$ ka weight hai

$$w_i = \frac{\pi_m(s_i \mid x_i)}{p_i}$$

Teen estimates:

$$A_m = \frac{1}{n} \sum_{i=1}^{n} w_i r_i, \quad B_m = \frac{\sum_i w_i r_i}{\sum_i w_i}$$

$$C_m = \frac{1}{n} \sum_{i=1}^{n} \left( \sum_{s} \pi_m(s \mid x_i)\, g(x_i, s) + w_i \, (r_i - g(x_i, s_i)) \right)$$

Andar wala sum **saare** snacks par chalta hai, dikhe hon ya nahi. Kisi menu ke saare weights 0 hon to uska $B_m$ `0` hai.

**Columns $A, B, C$ wala `(M, 3)` array, aur sabse bade $C$ wale menu ki jagah (0 se) return karo.** `1e-9` ke andar wali $C$ values barabar hain; **sabse chhoti** jagah jeetti hai.
