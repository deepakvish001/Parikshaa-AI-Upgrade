Poori zindagi me sabse kam compute wala model size dhoondo: ek baar training, phir $T$ tokens ke jawab.

Uska loss aise hai

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

aur use target loss $L^{*} > E$ exact paana hai. Training $6 N D$ flops leti hai aur baad me har jawab wala token $2N$ flops, to poori zindagi ka cost hai

$$\text{cost}(N, D) = 6 N D + 2 N T$$

Bada model target tak kam tokens me pahunchta hai par use karna mehenga hai. $N$ aur $D$ real numbers hain, aur $N$ ko data ke liye jagah chhodni chahiye: $A / N^{\alpha} < L^{*} - E$.

**`cheapest_for_life(E, A, alpha, B, beta, target, T)` likho.** Har argument 1-D array hai jisme har case ki ek entry; function **saare cases ek saath** solve karke paanch arrays return karta hai:

1. `log_n`: sabse kam cost wale size $N$ ka $\log_{10}$,
2. `log_d`: tab chahiye tokens $D$ ka $\log_{10}$,
3. `log_cost`: us sabse kam cost ka $\log_{10}$,
4. `share`: us cost ka training wala hissa, $6ND / \text{cost}$,
5. `extra`: $T = 0$ par best size ko usi $T$ ke liye use karne par kitna zyada mehenga (fraction me): $\text{cost}(N_0) / \text{cost}(N) - 1$.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
