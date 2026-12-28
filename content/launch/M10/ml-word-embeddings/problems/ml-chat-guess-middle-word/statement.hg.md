Ek keyboard chats se seekhta hai. Message ka ek shabd chhupa diya jaata hai, aur ek chhota model aas paas ke shabdon se use pehchanta hai. Tumhe ek batch ka loss aur training ke liye zaroori slopes likhne hain.

Model ke paas shape `(V, d)` ki do tables hain, jahan `V` shabdon ki ginti hai. `A` ki row $j$ shabd $j$ ka padosi wala vector $a_j$ hai. `B` ki row $k$ shabd $k$ ka jawab wala vector $b_k$ hai.

Ek example ke padosi $j_1, \dots, j_c$ aur chhupa shabd $y$ ho to:

$$h = \frac{1}{c} \sum_{i=1}^{c} a_{j_i} \qquad s_k = h \cdot b_k \qquad p_k = \frac{\exp(s_k)}{\sum_m \exp(s_m)}$$

$h$ padosiyon ka average hai, $s_k$ shabd $k$ ka score, aur $p_k$ uska chance. $m$ wala sum saare `V` shabdon par chalta hai. Do baar aane wala padosi do baar gina jaata hai. Example ka loss $-\log p_y$ hai, natural logarithm ke saath.

Batch shape `(n, L)` ke `ids` aur `mask` aur shape `(n,)` ke `y` mein aata hai. Jahan `mask` 0 hai wahan padosi nahi hai; wahan id `0` hai aur uska koi matlab nahi. **Jis example mein ek bhi padosi nahi, wo chhod diya jaata hai**: wo kuch nahi jodta, aur gina bhi nahi jaata.

Batch ka loss $J$ ginti mein aane wale examples ke loss ka average hai. Agar koi bhi ginti mein na ho, to $J$ aur saare slopes 0 hain.

**`middle_word_step(A, B, ids, mask, y)` likho.** Teen cheezein return karo: $J$, slopes ki table $\frac{\partial J}{\partial A}$ aur slopes ki table $\frac{\partial J}{\partial B}$, dono ki shape `(V, d)`. Scores kuch hazaar tak bade ho sakte hain, aur result tab bhi sahi hona chahiye. Inputs ko mat badalna.
