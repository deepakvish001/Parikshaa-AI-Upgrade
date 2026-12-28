Hamare board game **Gupha** mein `S` gufayein hain aur har ek mein `A` rassiyan, dono 0 se numbered. Rassi kheenchne par sona milta hai ya kuch chala jaata hai, aur raasta doosri gufa mein ya pahaad ke bahar jaata hai. Teen bachche ek hi log se seekhte hain ki kaunsi rassi kitni achhi hai. Unki saari notebooks `(S, A)` shape ki tables hain jo zeros se shuru hoti hain.

Log ki ek row `(s, a, r, z, c)` hai: gufa $s$ mein rassi $a$ kheenchi gayi, usne $r$ sona diya, aur player ab gufa $z$ mein hai, ya bahar agar $z$ `-1` hai. Aakhri number $c$ ek coin hai, 0 ya 1. Rows ek baar, kram se padhi jaati hain.

**Naina** ke paas ek notebook $N$ hai aur wo coin nahi dekhti. Har row ke liye

$$N[s, a] \leftarrow N[s, a] + \alpha \, (r + \gamma \max_b N[z, b] - N[s, a])$$

Uski dikkat: kuch lucky baar ke baad kamzor rassi bhi badhiya dikhti hai, aur maximum aisi hi rassiyan chunta hai. Uske scores zyada nikalte hain.

**Twins** Aman aur Bela ke paas ek ek notebook hai, $T_0$ aur $T_1$. Coin batata hai kiski baari hai: is row se sirf $T_c$ seekhti hai.

1. Jiski baari hai wo gufa $z$ ki sabse achhi rassi **apni** notebook se chunta hai: $b$ wo rassi hai jiska $T_c[z, b]$ sabse bada hai.
2. **Doosra** twin batata hai ki us rassi ki value kya hai: $T_{1-c}[z, b]$.
3. $T_c[s, a] \leftarrow T_c[s, a] + \alpha \, (r + \gamma \, T_{1-c}[z, b] - T_c[s, a])$

Player bahar ho to aage kuch nahi aata: teeno bachchon ke liye target sirf $r$ hai.

Taiyaar function `best_rope(row)` sabse achhi rassi deta hai: best se `1e-9` ke andar ke scores barabar maane jaate hain, aur sabse chhota number jeetta hai.

**`twin_scores(S, A, log, alpha, gamma)` likho.** `log` `(n, 5)` shape ka integer array hai. `T0`, `T1` aur length `S` ka array `gap` return karo: har gufa mein Naina twins ki mili-juli umeed se kitna zyada sochti hai,

$$\text{gap}[s] = \max_a N[s, a] - \max_a \frac{T_0[s, a] + T_1[s, a]}{2}$$
