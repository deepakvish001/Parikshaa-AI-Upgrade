Ek tagger station ki announcement ke shabdon ko place, number ya other mark karta hai. Team ko sirf sabse achhi tagging nahi chahiye. Har shabd ke liye wo jaanna chahti hai ki model har tag par **kitna pakka** hai.

Ek line mein $T$ shabd hain aur $K$ tags hain. Poori line ki ek tagging $y_1, \dots, y_T$ ka score hai

$$S(y) = \text{start}_{y_1} + \sum_{t=1}^{T} \text{emit}_{t, y_t} + \sum_{t=2}^{T} \text{trans}_{y_{t-1}, y_t} + \text{stop}_{y_T}$$

Saari $K^T$ taggings ho sakti hain, aur ek ka chance $e^{S(y)} / Z$ hai, jahan $Z$ saari taggings ke $e^{S(y)}$ ka jod hai.

**`tag_chances(start, stop, trans, emit)` likho.** `start` aur `stop` ka shape `(K,)` hai, `trans` ka shape `(K, K)` (row: pehle wala tag, column: agla tag) aur `emit` ka shape `(T, K)`. $\log Z$ (natural log) aur `(T, K)` shape ka array return karo: jagah `t, k` par un sab taggings ka kul chance jo shabd `t` ko tag `k` deti hain.

Scores 500 tak bade ho sakte hain aur lines lambi ho sakti hain, isliye $e^{S(y)}$ khud float mein nahi aata. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
