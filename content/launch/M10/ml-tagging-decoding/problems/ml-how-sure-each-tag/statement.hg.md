Line ke har shabd ke liye batao ki har tag kitna mumkin hai, saari taggings ko jodkar (forward-backward).

Line me $T$ shabd hain aur $K$ tags. Poori line ki ek tagging $y_1, \dots, y_T$ ka score hai

$$S(y) = \text{start}_{y_1} + \sum_{t=1}^{T} \text{emit}_{t, y_t} + \sum_{t=2}^{T} \text{trans}_{y_{t-1}, y_t} + \text{stop}_{y_T}$$

$K^T$ me se har tagging mumkin hai, aur uski chance $e^{S(y)} / Z$ hai, jahan $Z$ saari taggings par $e^{S(y)}$ ka sum hai.

**`tag_chances(start, stop, trans, emit)` likho.** `start` aur `stop` ki shape `(K,)` hai, `trans` ki `(K, K)` (row: pehle wala tag, column: agla tag) aur `emit` ki `(T, K)`. **$\log Z$ return karo** (natural log) aur `(T, K)` shape ka array: jagah `t, k` par un saari taggings ki kul chance jo shabd `t` ko tag `k` deti hain.

Scores 500 tak bade ho sakte hain aur lines lambi ho sakti hain, isliye $e^{S(y)}$ khud float me nahi aata. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
