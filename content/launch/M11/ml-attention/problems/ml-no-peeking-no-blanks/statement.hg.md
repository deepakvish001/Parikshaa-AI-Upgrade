Texts ke batch ke liye aisi attention nikaalo jisme koi jagah baad wale words ya **blanks** (padding) ko na dekhe.

`B` texts hain aur har text `T` jagahen leta hai. Blanks **aage** khade hain: text `b` me `lengths[b]` asli words hain, jo uski **aakhri** `lengths[b]` jagahen bharte hain. Unse pehle ki saari jagahen blanks hain.

Har jagah `i` ki query, key aur value hai. Jagah `i` ka jagah `j` ke liye score hai

$$s_{ij} = \frac{\sum_{k=1}^{d} Q_{ik} \cdot K_{jk}}{\sqrt{d}}$$

Asli jagah `i` jagah `j` ko tabhi sun sakti hai jab dono rules lagu hon:

- **no peeking** (causal mask): $j \le i$, yaani khud aur pehle wali jagahen;
- **no blanks** (padding mask): jagah `j` asli word hai.

Uske weights sirf allowed jagahon par softmax hain. Wo 1 jodte hain, aur baaki saari jagahon ko exact 0 milta hai:

$$O_i = \sum_{j\ \text{allowed}} w_{ij} \cdot V_j$$

Blank jagah ka output saare zeros hai.

**`careful_batch(Q, K, V, lengths)` likho.** `Q` aur `K` ki shape `(B, T, d)` aur `V` ki `(B, T, m)` hai, sab float64: pehle text, phir jagah, phir numbers. `lengths` ki shape `(B,)` hai, 1 se `T` tak ke whole numbers. **Outputs return karo**, shape `(B, T, m)`. Input me blanks zeros nahi hain: unme bache hue numbers hain, kuch bahut bade, aur inme se koi bhi kisi output ko nahi badalna chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
