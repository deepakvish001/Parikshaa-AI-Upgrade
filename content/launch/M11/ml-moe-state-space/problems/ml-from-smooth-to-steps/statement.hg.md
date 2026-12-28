Ek state space layer poore sentence ko `n` numbers mein yaad rakhti hai, yahi uski **state** $x$ hai. Kaagaz par state samay ke saath lagaataar badalti hai. Har number $i$ ka apna rate $a_i$ hai aur `m` inputs $u$ use dhakelte hain:

$$\frac{d x_i}{dt} = a_i x_i + \sum_{j} B_{ij} u_j$$

Computer $\Delta$ (`step`) lambai ke kadmon mein chalta hai. Tumhe aise numbers $\bar{a}_i$ aur $\bar{B}_{ij}$ chahiye jo ek kadam ki state ko agle kadam ki state mein badal dein:

$$x_i^{new} = \bar{a}_i x_i + \sum_{j} \bar{B}_{ij} u_j$$

Do rules chalte hain.

**Rule `hold`.** Poore kadam mein input wahi rehta hai, aur lagaataar wali equation bilkul exact chalti hai. Tab

$$\bar{a}_i = \exp(a_i \Delta), \quad \bar{B}_{ij} = B_{ij} \int_0^{\Delta} \exp(a_i s) \, ds$$

**Rule `middle`.** Ek kadam ka badlaav $\Delta$ guna rate hai, aur rate mein purani aur nayi state ka average lagta hai:

$$x_i^{new} - x_i = \Delta \left( a_i \frac{x_i^{new} + x_i}{2} + \sum_{j} B_{ij} u_j \right)$$

Ise haath se $x_i^{new}$ ke liye solve karo aur iske $\bar{a}_i$ aur $\bar{B}_{ij}$ nikaalo.

**`to_steps(a, B, step, rule)` likho.** `a` ki shape (n,) hai, `B` ki shape (n, m), `step` ek positive number hai aur `rule` text `"hold"` ya `"middle"` hai. $\bar{a}$ shape (n,) mein aur $\bar{B}$ shape (n, m) mein return karo.

Rate bilkul 0 ho sakta hai, ya $10^{-15}$ jitna chhota, phir bhi jawab chhoot ke andar hona chahiye. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
