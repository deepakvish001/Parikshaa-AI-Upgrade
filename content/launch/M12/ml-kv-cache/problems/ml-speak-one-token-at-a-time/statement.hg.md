Ek attention head mein har token row $x_i$ se ek query $q_i = x_i W_q$, ek key $k_i = x_i W_k$ aur ek value $v_i = x_i W_v$ banti hai. Token `i` ka output `i` tak ke saare tokens (khud bhi) ki values ka weighted mean hai:

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{k}}, \qquad a_{ij} = \frac{\exp(s_{ij})}{\sum_{l \le i} \exp(s_{il})}, \qquad o_i = \sum_{j \le i} a_{ij} v_j$$

Root ke neeche `k` query row ki length hai. Koi token apne baad wale token ko kabhi nahi dekhta.

Jab model bolta hai to tokens ek saath nahi aate. Pehle prompt aata hai, phir chhote **chunks**, aksar ek hi token ke. Har chunk par sab kuch dobara padhna bahut dheema hai. Isliye head ko pehle ke chunks se zaroori cheezein yaad rakhni hain.

**Class `CachedHead` likho** jisme do methods hon:

- `__init__(self, Wq, Wk, Wv)`: weights, shapes `(d, k)`, `(d, k)` aur `(d, m)`. Abhi tak koi token nahi dekha.
- `feed(self, X)`: agla chunk, shape `(c, d)`, `c ≥ 1`. **Inhi** `c` tokens ke outputs return karo, shape `(c, m)`.

Saare outputs milkar wahi hone chahiye jo poora sequence ek saath dene par aate. Scores 1000 se bade ya -1000 se chhote ho sakte hain, tab bhi jawab sahi number hona chahiye. Inputs ko mat badalna.

Class ke aas paas ka program har case ke liye naya head banata hai, chunks ko order mein deta hai aur saari output rows print karta hai. Har chunk tumhe sirf ek baar milta hai.
