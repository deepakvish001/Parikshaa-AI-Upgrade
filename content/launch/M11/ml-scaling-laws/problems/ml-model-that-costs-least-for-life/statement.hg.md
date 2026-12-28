Ek model ek baar train hota hai aur phir apni zindagi mein $T$ tokens ke jawab deta hai. Uska loss is niyam par chalta hai

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

aur use target loss $L^{*} > E$ theek theek chhoona hai. Training mein $6 N D$ flops lagte hain aur baad mein har jawab wale token par $2N$ flops, isliye poori zindagi ka kharch

$$\text{cost}(N, D) = 6 N D + 2 N T$$

Bade model ko target tak pahunchne ke liye kam tokens chahiye, par use chalana mehenga hai. $N$ aur $D$ real numbers hain, aur $N$ ko data ke liye jagah chhodni hai: $A / N^{\alpha} < L^{*} - E$.

**`cheapest_for_life(E, A, alpha, B, beta, target, T)` likho.** Har argument ek 1-D array hai jisme har case ki ek entry hai; function **saare cases ek saath** hal karta hai aur paanch arrays return karta hai:

1. `log_n`: sabse kam kharch wale size $N$ ka $\log_{10}$,
2. `log_d`: tab chahiye tokens $D$ ka $\log_{10}$,
3. `log_cost`: us sabse kam kharch ka $\log_{10}$,
4. `share`: us kharch ka training wala hissa, $6ND / \text{cost}$,
5. `extra`: $T = 0$ par jo size best hai, use isi $T$ ke liye chalayein to wo kitna mehenga padta hai, ek fraction ki tarah: $\text{cost}(N_0) / \text{cost}(N) - 1$.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
