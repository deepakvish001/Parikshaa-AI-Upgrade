Udhaar ki gintiyon ko confidence-weighted ALS se factorise karo, jahan udhaar na lena sirf kamzor "na" hai.

$r_{ui}$ batata hai insaan $u$ ne tool $i$ kitni baar liya. Har jode ka wish $y_{ui}$ 1 hai jab $r_{ui} > 0$ ho, warna 0, aur trust $c_{ui} = 1 + \alpha \cdot r_{ui}$. Insaan ki rows $p_u$ aur tool ki $q_i$ mein `f` numbers; guess $p_u \cdot q_i$. Loss **saare** jodon par:

$$L = \sum_{u, i} c_{ui} \, (y_{ui} - p_u \cdot q_i)^2 + \lambda \left( \sum_u \|p_u\|^2 + \sum_i \|q_i\|^2 \right)$$

Ek **sweep**:

1. Saare $q$ fixed rakho aur har $p_u$ ko wo exact values do jo $L$ sabse chhota karein.
2. Naye $p$ fixed rakho aur har $q_i$ ko usi tarah set karo.

**`learn_from_loans(who, what, times, people, alpha, lam, Q, sweeps)` likho.** `who`, `what`, `times` 1-D integer arrays: `who[j]` ne `what[j]` theek `times[j]` baar liya; jo jode nahi unka $r = 0$. `Q` shuru wali tool table `(tools, f)`; use mat badlo. `(people, f)` shape ka **`P`, aakhri `Q`, aur har sweep ke baad ke $L$ ki list return karo**.

Kisi ke koi loan na ho sakte hain, aur koi tool kabhi na liya gaya ho.
