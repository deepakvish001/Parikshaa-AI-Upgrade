Groups ke adhoore summaries se total variance ko route ke andar aur routes ke beech me baanto.

Har slip **ek** route ki kuch trains batati hai: `route` (1 se `R`), `count`, `mean` time, aur `var` (divisor `count`). Route ki kai slips ho sakti hain; `count` 0 wali slip kuch nahi batati; kisi route ki koi train nahi bhi ho sakti.

Kul $N$ trains, mean $m$, aur route $r$ ki $n_r$ trains, mean $m_r$, variance $v_r$ (divisor $n_r$):

$$\text{inside} = \frac{1}{N} \sum_{r} n_r v_r \qquad \text{between} = \frac{1}{N} \sum_{r} n_r (m_r - m)^2$$

$$\text{share} = \frac{\text{between}}{\text{inside} + \text{between}}$$

**`route_share(route, count, mean, var, R)` likho.** Pehle chaar 1-D arrays, har slip ki ek value.

**Paanch numbers return karo:** $m$, inside, between, inside + between, share. inside + between `0.000000001` tak ho to share `0`. Inputs ko mat badalna.

Times das lakh ke paas ho sakte hain aur seconds ka hi farak; sahi rehna chahiye. Aas paas ka program cases padhta hai aur results print karta hai.
