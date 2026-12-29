`n` jude model variants mein bas ek aur run ka paisa hai. Nikaalo ki kaunsa run per rupee sabse zyada faayde ka hai.

**Do functions likho:**

- `gain(i, m, A, u, t)` $G_i$ deta hai. `A` `(n, d)`; `m`, `u`, `t` `(n,)`; `i` 0 se.
- `next_run(m, A, u, t, price)` `gain` use karta hai: saare `n` gains, sabse zyada gain **per rupee** wala variant (1 se gina, 0 se nahi), aur uska gain per 1000 rupees deta hai.

Variant $i$ ke asli score ke baare mein belief:

$$\theta_i = m_i + \sum_{f=1}^{d} A_{if} \cdot g_f + u_i \cdot h_i$$

Saare $g_f$, $h_i$ independent standard normals. $g_f$ part $f$ ki shared kismat; $h_i$ variant $i$ ki apni. To $m_i$ aaj ka expected true score.

Variant $i$ chalane ka kharch $c_i$ rupees aur dikhta hai $\theta_i$ plus normal error (mean 0, standard deviation $t_i$, independent). **Saare** variants ka belief probability ke rules se update hota hai, aur sabse bade expected true score wala ship hota hai (koi bhi variant, chala ho ya nahi).

$$G_i = \mathbb{E}[\text{largest expected true score after the run}] - \max_j m_j$$

aaj ke belief ke hisaab se run jo dikha sakta hai us par average. Jawab rounding tak exact ho, random sampling ka average nahi.
