Chai stalls ko `k` depots saamaan dete hain. Baar baar har depot apne stalls ke mean par jaata hai aur har stall apna sabse nazdeek depot dhoondhta hai. Zyadatar stalls kabhi nahi badalte, isliye zyadatar distances bekaar naapi jaati hain. Ye rule bina naape saabit karta hai ki "kuch nahi badla".

Har stall $i$ apna depot $a_i$ rakhta hai, ek number $u_i$ jo us depot ki distance se **kabhi kam nahi** hota, aur ek number $l_i$ jo kisi bhi doosre depot ki distance se **kabhi zyada nahi** hota.

**Shuruaat.** Saari `n · k` distances naapo. $a_i$ sabse nazdeek depot hai, $u_i$ sabse chhoti distance, $l_i$ doosri sabse chhoti.

**Har round:**

1. Har depot apne stalls ke mean par jaata hai; bina stalls wala depot wahin rehta hai. Maan lo $p_j$ wo distance hai jitna depot $j$ chala.
2. $u_i$ mein $p_{a_i}$ judta hai, aur $l_i$ mein se saare $p_j$ ka **sabse bada** ghatta hai.
3. Maan lo $s_j$ nayi jagahon par depot $j$ se sabse nazdeek doosre depot ki distance ka **aadha** hai. Stall $i$ ka bar ye hai:

$$b_i = \max(l_i, s_{a_i})$$

4. Agar $u_i \le b_i$, to stall $i$ ka kaam ho gaya. Warna uske apne depot ki distance naapo (**1** distance) aur use $u_i$ mein rakho. Ab $u_i \le b_i$ ho to kaam ho gaya. Warna baaki depots bhi naapo (**k - 1** distances) aur $a_i$, $u_i$ aur $l_i$ ko shuruaat ki tarah set karo.

**`fewer_looks(X, C, rounds)` likho.** `X` ka shape `(n, d)` hai, pehle depots `C` ka shape `(k, d)`, dono floats. Shuruaat karo aur phir theek `rounds` rounds. Aakhri round ke baad ke depots aur naapi gayi stall-se-depot distances ki ginti return karo. Depots ke beech ki distances nahi gini jaati. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
