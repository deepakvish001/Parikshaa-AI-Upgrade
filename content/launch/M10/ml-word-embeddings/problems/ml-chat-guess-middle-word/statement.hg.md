Ek batch ka CBOW loss aur training ke gradients nikaalo: model chat ka chhupa shabd uske aas paas ke shabdon se pehchanta hai.

Model ke paas `(V, d)` shape ki do tables hain, `V` shabdon ki ginti hai. `A` ki row $j$ shabd $j$ ka padosi wala vector $a_j$ hai. `B` ki row $k$ shabd $k$ ka answer wala vector $b_k$.

Padosiyon $j_1, \dots, j_c$ aur chhupe shabd $y$ wale ek example ke liye:

$$h = \frac{1}{c} \sum_{i=1}^{c} a_{j_i} \qquad s_k = h \cdot b_k \qquad p_k = \frac{\exp(s_k)}{\sum_m \exp(s_m)}$$

$h$ padosiyon ka average hai, $s_k$ shabd $k$ ka score, aur $p_k$ uski chance. $m$ par sum saare `V` shabdon par chalta hai. Do baar aaya padosi do baar gina jaata hai. Example ka loss $-\log p_y$ hai, natural logarithm ke saath.

Batch `(n, L)` shape ke `ids` aur `mask` aur `(n,)` shape ke `y` me aata hai. Jahan `mask` 0 hai wahan padosi nahi; wahan id `0` hai aur uska koi matlab nahi. **Jis example me ek bhi padosi nahi, use chhod do**: wo kuch nahi jodta aur gina nahi jaata.

Batch loss $J$ gine jaane wale examples ke loss ka average hai. Koi na gina jaaye to $J$ aur saare slopes 0 hain.

**`middle_word_step(A, B, ids, mask, y)` likho.** Teen cheezein return karo: $J$, slopes ki table $\frac{\partial J}{\partial A}$ aur slopes ki table $\frac{\partial J}{\partial B}$, dono `(V, d)` shape ki. Scores kuch hazaar tak ho sakte hain, phir bhi result sahi hona chahiye. Inputs ko mat badalna.
