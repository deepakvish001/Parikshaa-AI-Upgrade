`best_cut(x, y, kinds)` theek karo, jo classification tree ka pehla cut nikaalta hai. Ise ek akela jar kaatna pasand hai, aur iske threshold par dono taraf haath se ginne par score alag aata hai. Ek se zyada galti ho sakti hai. Ready function `mix` sahi hai.

**Ise kya karna chahiye.** `x` float array `(n, d)`; `y` mein kinds, 0, se lekar `kinds - 1`. Kind $j$ ka share $p_j$ ho to group ka mix:

$$G = 1 - \sum_{j} p_j^2$$

Cut `(c, h)` jar ko column `c` zyada se zyada `h` hone par baayein bhejta hai, warna daayein:

$$\text{score} = \frac{n_L G_L + n_R G_R}{n}$$

**Chhota behtar hai.** `h`, sorted column `c` ki do paas-paas ki **alag** values ke theek beech hona chahiye. `0.000000001` ke andar wale scores barabar; sabse chhota column, phir sabse chhota `h` jeetta hai. Koi cut possible na ho to `-1, 0.0` aur saare jars ka mix return karo.

**Column (0 se), threshold aur score return karo.** Inputs ko mat badalna.
