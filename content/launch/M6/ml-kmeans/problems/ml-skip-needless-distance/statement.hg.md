k-means chalao, jin distance naap ko bounds bekaar saabit karein unhe chhodo, aur naape gaye gino.

Har stall $i$ apna depot $a_i$, ek number $u_i$ jo us tak ki doori se **kabhi kam nahi**, aur $l_i$ jo kisi doosre depot ki doori se **kabhi zyada nahi**, rakhta hai.

**Shuruaat.** Saari `n · k` dooriyan naapo. $a_i$ sabse paas depot, $u_i$ sabse chhoti doori, $l_i$ doosri sabse chhoti.

**Har round:**

1. Har depot apne stalls ke mean par jaata hai (stall nahi to wahin). $p_j$ depot $j$ kitna hila.
2. $u_i$ $p_{a_i}$ se badhta hai, aur $l_i$ saare $p_j$ mein **sabse bade** se ghatta hai.
3. Nayi jagahon par $s_j$ depot $j$ se sabse paas doosre depot ki doori ka **aadha** hai:

$$b_i = \max(l_i, s_{a_i})$$

4. $u_i \le b_i$ ho to stall $i$ ho gaya. Warna uske apne depot ki doori (**1** distance) $u_i$ mein naapo. Ab $u_i \le b_i$ ho to ho gaya. Warna baaki depots naapo (**k - 1** distances) aur shuruaat ki tarah $a_i$, $u_i$, $l_i$ set karo.

**`fewer_looks(X, C, rounds)` likho.** `X` ka shape `(n, d)`, pehle depots `C` ka `(k, d)`, dono floats. Shuruaat aur theek `rounds` rounds karo. Aakhri round ke baad ke **depots** aur naape gaye **stall-to-depot distances ki ginti return karo** (depot-to-depot nahi gine jaate). Inputs mat badalna.
