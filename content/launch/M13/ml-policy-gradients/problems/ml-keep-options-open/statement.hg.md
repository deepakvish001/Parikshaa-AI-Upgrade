Sirf legal moves par softmax ki entropy, aur entropy bonus ka gradient nikaalo.

**`openness(scores, legal, beta)` likho.** Dono arrays `(n, k)` hain: turn $i$, token $j$. Softmax mein sirf `legal[i, j] = 1` wale tokens hain; illegal token ka chance **theek 0** hai, uska score kuch bhi ho. Natural log ke saath:

$$H_i = -\sum_{j\ \text{legal}} \pi_{ij} \cdot \log \pi_{ij}$$

- Ek legal token wali turn ka $H_i = 0$, aur wo gini jaati hai.
- Bina legal token wali turn mean mein **nahi** gini jaati.

**Do cheezein return karo:**

1. gini turns par $H_i$ ka mean (koi na ho to 0);
2. $\beta \cdot \partial H_i / \partial z_{ij}$ ka `(n, k)` array, $z_{ij}$ score hai. Ise turns ki ginti se divide nahi karte. Illegal tokens aur na gini turns ke liye 0.

Derivative pehle kaagaz par nikaalo. Scores hazaaron mein ho sakte hain; koi entry `nan` ya infinite nahi honi chahiye. Inputs ko mat badalna.
