Ek code se doosre code tak do tareekon se jao, seedhe aur arc par, aur har step ko pixels mein decode karo.

**`walk_prints(A, B, W, c, m)` likho.** `A` aur `B` ka shape `(n, k)` hai: dono ki row `i` codes $a$ aur $b$ ka pair `i` banati hai. `W` `(k, d)`, `c` `(d,)` hai. Time $s$ 0 se 1 tak barabar doori wali `m` values leta hai, dono ends samet.

**Seedhi walk:** $z(s) = (1 - s)a + sb$

**Arc walk**, jahan $\theta$ radians mein $a$ aur $b$ ke beech ka angle hai, 0 se $\pi$ tak:

$$z(s) = \frac{\sin((1 - s)\theta)}{\sin\theta}a + \frac{\sin(s\theta)}{\sin\theta}b$$

Is formula mein codes apni lambai rakhte hain. Jab $a$ ya $b$ poora zeros ho, ya $|\cos\theta| > 0.9995$ ho (lagbhag same ya ulti disha), us pair ki arc walk seedhi walk jaisi hi hai.

Decoder $x = \sigma(z W + c)$ hai, har pixel par $\sigma(u) = 1 / (1 + e^{-u})$; $z$ `k` numbers ki ek row hai.

**Shape `(n, m, d)` ke do arrays return karo**: pehle seedhi walks decode ki hui, phir arc walks. Inputs ko mat badalna.
