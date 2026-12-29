Continuous state space layer ko step wale roop me badlo. Layer sentence ko `n` numbers, yaani apne **state** $x$, me yaad rakhti hai. Har number $i$ ki apni rate $a_i$ hai aur use `m` inputs $u$ dhakka dete hain:

$$\frac{d x_i}{dt} = a_i x_i + \sum_{j} B_{ij} u_j$$

Computer $\Delta$ (`step`) length ke steps me chalta hai. Tumhe aise numbers $\bar{a}_i$ aur $\bar{B}_{ij}$ chahiye jo ek step ke state ko agle step ke state me badlein:

$$x_i^{new} = \bar{a}_i x_i + \sum_{j} \bar{B}_{ij} u_j$$

**Rule `hold`.** Poore step me input wahi rehta hai, aur smooth equation bilkul follow hoti hai. Tab

$$\bar{a}_i = \exp(a_i \Delta), \quad \bar{B}_{ij} = B_{ij} \int_0^{\Delta} \exp(a_i s) \, ds$$

**Rule `middle`.** Step me change $\Delta$ guna rate hai, aur rate purane aur naye state ka average use karti hai:

$$x_i^{new} - x_i = \Delta \left( a_i \frac{x_i^{new} + x_i}{2} + \sum_{j} B_{ij} u_j \right)$$

Ise haath se $x_i^{new}$ ke liye solve karke uske $\bar{a}_i$ aur $\bar{B}_{ij}$ nikaalo.

**`to_steps(a, B, step, rule)` likho.** `a` ki shape (n,), `B` ki (n, m), `step` positive number aur `rule` text `"hold"` ya `"middle"` hai. **$\bar{a}$ return karo** shape (n,) aur $\bar{B}$ shape (n, m) me.

Rate exact 0 ya $10^{-15}$ jitni chhoti ho sakti hai, phir bhi answer tolerance ke andar hona chahiye. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
