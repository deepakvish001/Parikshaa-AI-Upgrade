Jo model agla shabd likhta hai, use baad mein aane wale shabd nahi dekhne chahiye. Aur jab alag lambai ke kai texts ek saath jaate hain, to chhote texts mein **blanks** bhare jaate hain, yaani aisi jagah jahan koi shabd nahi. Blank ko kisi ko nahi sunna hai.

Yahan ek batch mein `B` texts hain aur har text `T` jagah leta hai. Blanks **aage** khade hain: text `b` mein `lengths[b]` asli shabd hain, aur wo uski **aakhri** `lengths[b]` jagah bharte hain. Unse pehle ki saari jagah blank hain.

Har jagah `i` ki ek query, ek key aur ek value hai, jaise har attention mein. Jagah `j` ke liye jagah `i` ka score hai

$$s_{ij} = \frac{\sum_{k=1}^{d} Q_{ik} \cdot K_{jk}}{\sqrt{d}}$$

Asli jagah `i` jagah `j` ko tabhi sun sakti hai jab dono niyam sahi hon:

- **aage jhaankna mana** (causal mask): $j \le i$, yaani khud aur pehle ki jagah;
- **blank mana** (padding mask): jagah `j` par asli shabd hai.

Uske weights sirf allowed jagahon par softmax hain. Unka jod 1 hai, aur baaki sab jagahon ko theek 0 milta hai:

$$O_i = \sum_{j\ \text{allowed}} w_{ij} \cdot V_j$$

Blank jagah ka output saare zero hai.

**`careful_batch(Q, K, V, lengths)` likho.** `Q` aur `K` ka shape `(B, T, d)` hai aur `V` ka `(B, T, m)`, sab float64: pehle text, phir jagah, phir numbers. `lengths` ka shape `(B,)` hai, 1 se `T` tak ke whole numbers. Outputs return karo, shape `(B, T, m)`. Input mein blanks zero nahi hain: unme bache hue numbers pade hain, kuch bahut bade, aur unse koi output nahi badalna chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
