Server par ek bada model parcel ki photos ko `c` kinds mein baantta hai. Phone par ek chhote model ko usse seekhna hai. Ek photo ke liye bada model `c` scores $v$ deta hai aur chhota `c` scores $z$. Softness $T$ ke saath scores chances bante hain:

$$p_j = \frac{\exp(v_j / T)}{\sum_k \exp(v_k / T)} \qquad q_j = \frac{\exp(z_j / T)}{\sum_k \exp(z_k / T)}$$

Maan lo $s$ softness `1` ke saath chhote model ke chances hain, aur $y$ sahi kind hai. Natural log ke saath ek photo ka loss hai

$$\ell = (1 - a) \cdot (-\log s_y) + a \cdot T^2 \cdot \sum_j p_j \log \frac{p_j}{q_j}$$

Kuch photos ki **sahi kind pata nahi**, use `-1` likha hai. Unke liye pehla hissa `0` hai; doosra hissa waisa hi rehta hai, $a$ se guna hua. Loss $L$ **saari** `n` photos par $\ell$ ka mean hai.

**`lesson(Z, V, y, T, a)` likho.** `Z` aur `V` `(n, c)` shape ke float arrays hain, chhote aur bade model ke scores; `y` length `n` ka integer array hai; `T` aur `a` floats hain. $L$ return karo aur `(n, c)` shape ka array jismein chhote model ke har score ke liye loss ka slope $\partial L / \partial Z_{ij}$ ho.

Scores `2000` tak bade ho sakte hain, jahan $\exp$ overflow karta hai, phir bhi sahi jawab aam numbers hain. Jahan $p_j$ itna chhota hai ki `0` gina jaaye, wahan sum ka uska term `0` hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
