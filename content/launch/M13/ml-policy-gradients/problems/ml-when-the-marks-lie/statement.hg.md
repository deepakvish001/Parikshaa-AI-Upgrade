Kharaab judge ke khilaaf zyada train karne par asli quality pehle badhti hai, phir girti hai. Wo training strength $\beta$ dhundho jahan asli quality sabse zyada ho.

**`when_marks_lie(logw, proxy, true, first, top)` likho.** `logw` (base log weights), `proxy` (judge ke marks $q_i$) aur `true` (asli keemat $g_i$) flat arrays hain: message 0 ke replies, phir message 1 ke, aur aage. `first[m]` message $m$ ke pehle reply ki jagah hai.

Base chance $p_i$ = $\exp(\text{logw}_i)$ bata **usi message** ke $\exp(\text{logw})$ ka jod. Strength $\beta$ par:

$$\pi_\beta(i) = \frac{p_i \cdot \exp(\beta \cdot q_i)}{\sum_{j} p_j \cdot \exp(\beta \cdot q_j)}$$

Ek hi $\beta$ **saare** `M` messages ke liye:

$$J(\beta) = \frac{1}{M} \sum_{m} \sum_{i \in m} \pi_\beta(i) \cdot g_i$$

**Teen numbers return karo:**

1. 0 se `top` mein sabse bade $J$ wala $\beta^*$; $J$ har jagah same ho to 0;
2. gain $J(\beta^*) - J(0)$;
3. messages par $\sum_i \pi_{\beta^*}(i) \cdot \log(\pi_{\beta^*}(i) / p_i)$ ka mean.

Teeno `0.000002` tak sahi hone chahiye. Vaada hai ki $J$ constant hai, ya sirf badhta, ya sirf girta, ya pehle badhkar girta. Range ke andar wale peak par $J$ ka slope strength ki har unit par 0.01 se zyada girta hai; peak se door slope size mein 0.00000001 se chhota kabhi nahi. $J$ tabhi constant hai jab har message mein saare judge marks barabar hon ya saari asli keematein barabar. Asli keematein badi aur thodi si alag ho sakti hain, jaise 1000000.2 aur 1000000.5. Inputs ko mat badalna.
