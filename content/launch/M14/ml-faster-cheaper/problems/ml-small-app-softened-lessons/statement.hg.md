Distillation loss aur uska gradient nikaalo: chhota model bade model aur asli labels dono se seekhta hai.

**`lesson(Z, V, y, T, a)` likho.** `Z` aur `V` float arrays `(n, c)`: chhote aur bade model ke scores; `y` length `n` ka integer array; `T`, `a` floats. Scores $v$ (bada) aur $z$ (chhota), softness $T$ ke saath:

$$p_j = \frac{\exp(v_j / T)}{\sum_k \exp(v_k / T)} \qquad q_j = \frac{\exp(z_j / T)}{\sum_k \exp(z_k / T)}$$

$s$ chhote model ke softness `1` wale chances, $y$ asli kind, natural log:

$$\ell = (1 - a) \cdot (-\log s_y) + a \cdot T^2 \cdot \sum_j p_j \log \frac{p_j}{q_j}$$

Jis photo ka true kind `-1` hai uska koi nahi: pehla hissa `0`, doosra waisa hi, $a$ guna. $L$ **saare** `n` photos par $\ell$ ka mean hai.

**$L$ aur $\partial L / \partial Z_{ij}$ ka `(n, c)` array return karo.**

Scores `2000` tak ho sakte hain, jahan $\exp$ overflow hota hai, par jawab aam numbers hain. Jahan $p_j$ itna chhota ho ki `0` gina jaaye, uska term `0` hai. Inputs ko mat badalna.
