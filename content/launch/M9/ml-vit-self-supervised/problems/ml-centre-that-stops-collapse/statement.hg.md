Wo centre dhoondho jo teacher ke outputs ko bilkul balanced kare, phir self-distillation loss nikaalo.

**Student** bina labels ke **teacher** se seekhta hai; dono har view ke `K` numbers dete hain. **Collapse** (hamesha same jawab, jaise "output 3") rokne ke liye teacher ke numbers se centre `c` ghataya jaata hai.

`teacher` `(2, n, K)` hai, `n` photos ke views 0 aur 1, temperature $T_t$ ke saath:

$$p_{gik} = \frac{e^{(\text{teacher}_{gik} - c_k) / T_t}}{\sum_{m} e^{(\text{teacher}_{gim} - c_m) / T_t}}$$

**Fair centre** wo `c` hai jiske liye

$$\frac{1}{2n} \sum_{g, i} p_{gik} = \frac{1}{K} \text{ for every } k, \qquad \sum_{k} c_k = 0$$

Aisa theek ek hi hota hai.

**Loss.** `student` `(V, n, K)` hai, `V ≥ 2` views; views 0 aur 1 teacher wale bhi hain. Temperature $T_s$ aur **bina** centre ke $r_{vik}$, $\text{student}_{vik} / T_s$ ka `k` par softmax hai. Har teacher view `g` har student view `v` se compare hota hai **usi ek ko chhodkar**:

$$L = \frac{1}{2 (V - 1)\, n} \sum_{g=0}^{1} \sum_{v \ne g} \sum_{i} \left( - \sum_{k} p_{gik} \log r_{vik} \right)$$

Natural log.

**`fair_centre_loss(teacher, student, Tt, Ts)` likho.** Centre `(K,)` aur loss return karo. Centre number by number compare hota hai, to "lagbhag fair" kaafi nahi: saare averages `1/K` se `0.000000000001` ke andar hon to centre `0.000001` se behtar sahi hai. Photos aise groups mein ho sakti hain jo mushkil se outputs share karte hain, aur rows outputs se kam ho sakti hain. Inputs ko mat badalna.
