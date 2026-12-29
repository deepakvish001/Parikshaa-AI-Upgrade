Ek hi log se plain Q-learning aur Double Q-learning dono seekho, aur naapo ki plain Q-learning kitna zyada andaza lagata hai.

**`twin_scores(S, A, log, alpha, gamma)` likho.** `log` integer array `(n, 5)` hai. Saari tables `(S, A)` hain, zeros se shuru. Row `(s, a, r, z, c)`: cave $s$ mein rope $a$ kheenchi, $r$ gold mila, ab cave $z$ mein, ya $z$ `-1` ho to bahar; $c$ ek coin hai, 0 ya 1. Rows ek baar, order mein padho.

**Naina** ki ek table $N$ hai aur wo coin nahi dekhti:

$$N[s, a] \leftarrow N[s, a] + \alpha \, (r + \gamma \max_b N[z, b] - N[s, a])$$

**Twins** ki tables $T_0$ aur $T_1$ hain. Row se sirf $T_c$ seekhti hai:

1. $b$ = sabse bade $T_c[z, b]$ wali rope (seekhne wale ki **apni** table).
2. **Doosri** table uski keemat batati hai: $T_{1-c}[z, b]$.
3. $T_c[s, a] \leftarrow T_c[s, a] + \alpha \, (r + \gamma \, T_{1-c}[z, b] - T_c[s, a])$

Bahar ho to teeno ke liye target sirf $r$ hai.

Ready function `best_rope(row)` best rope deta hai: best se `1e-9` ke andar wale scores barabar, sabse chhota number jeetta hai.

**`T0`, `T1` aur length `S` ka array `gap` return karo:**

$$\text{gap}[s] = \max_a N[s, a] - \max_a \frac{T_0[s, a] + T_1[s, a]}{2}$$
