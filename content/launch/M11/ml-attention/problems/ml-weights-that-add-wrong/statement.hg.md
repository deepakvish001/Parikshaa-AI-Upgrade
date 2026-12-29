**Galti dhoondo aur `listen_all(Q, K, V)` theek karo.** Ye bina error ke chalta hai aur shapes sahi hain, par ek listener ke weights ka jod 0.4 aur doosre ka 1.9 aata hai, jabki har ek ka 1 hona chahiye.

`m` listeners ek saath poochhte hain aur `n` speakers jawab dete hain. Har listener ki **query** hai, har speaker ki **key** aur **value**. Weights ki table, har row ek listener aur har column ek speaker, **attention map** hai. Listener `i` ke liye scores uski query ke har key se dot products hain, softmax **usi listener** ke scores ko weights banata hai, aur weights values mix karte hain:

$$S_{ij} = \sum_{k=1}^{d} Q_{ik} \cdot K_{jk} \qquad W_{ij} = \frac{\exp(S_{ij})}{\sum_{r=1}^{n} \exp(S_{ir})} \qquad O_i = \sum_{j=1}^{n} W_{ij} \cdot V_j$$

`Q` ki shape `(m, d)`, `K` ki `(n, d)` aur `V` ki `(n, p)` hai, sab float64. **Map `W` return karo**, shape `(m, n)`, aur mixes `O`, shape `(m, p)`. Scores kisi cheez se bhaag nahi hote. Wo bade ho sakte hain (1000 paar), phir bhi answer sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
