Aisa attention head likho jo tokens chhote **chunks** me leta hai aur sab dobara padhne ki jagah zaroori cheezein cache karta hai.

Har token row $x_i$ query $q_i = x_i W_q$, key $k_i = x_i W_k$ aur value $v_i = x_i W_v$ deti hai. Token `i` ka output `i` tak (khud samet) ke saare tokens ki values ka weighted mean hai:

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{k}}, \qquad a_{ij} = \frac{\exp(s_{ij})}{\sum_{l \le i} \exp(s_{il})}, \qquad o_i = \sum_{j \le i} a_{ij} v_j$$

Root ke neeche `k` query row ki length hai. Token baad wale token ko kabhi nahi dekhta. Pehle prompt aata hai, phir chhote chunks, aksar ek hi token ke.

**Class `CachedHead` likho**, do methods ke saath:

- `__init__(self, Wq, Wk, Wv)`: weights, shapes `(d, k)`, `(d, k)` aur `(d, m)`. Abhi koi token nahi dekha.
- `feed(self, X)`: agla chunk, shape `(c, d)`, `c ≥ 1`. **In** `c` tokens ke outputs return karo, shape `(c, m)`.

Saare outputs milkar wahi hone chahiye jo poori sequence ek saath dene par aate. Scores 1000 se bade ya -1000 se chhote ho sakte hain, phir bhi answer proper number hona chahiye. Inputs ko mat badalna.

Class ke aas paas ka program har case ke liye naya head banata hai, chunks order me deta hai aur saari output rows print karta hai. Har chunk tumhe sirf ek baar milta hai.
