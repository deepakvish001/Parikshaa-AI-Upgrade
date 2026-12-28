Ab `m` sunne wale ek saath sawaal poochte hain, aur `n` bolne wale sabko jawab dete hain. Har sunne wale ki ek **query** hai (use kya chahiye), har bolne wale ki ek **key** (baat kis baare mein hai) aur ek **value** (sunne wala usse kya leta hai). Weights ki table, jisme har row ek sunne wala aur har column ek bolne wala hai, **attention map** kehlati hai.

Sunne wale `i` ka niyam: uske scores uski query aur har key ke dot product hain, softmax **uske** scores ko weights mein badalta hai, aur weights values ko mix karte hain.

$$S_{ij} = \sum_{k=1}^{d} Q_{ik} \cdot K_{jk} \qquad W_{ij} = \frac{\exp(S_{ij})}{\sum_{r=1}^{n} \exp(S_{ir})} \qquad O_i = \sum_{j=1}^{n} W_{ij} \cdot V_j$$

Starter wala program ek dost ne likha hai. Wo bina error ke chalta hai aur shapes bhi sahi hain. Par jaanch karne par ek sunne wale ke weights ka jod 0.4 aata hai aur doosre ka 1.9, jabki har ek ka jod 1 hona chahiye.

**Galti dhoondho aur `listen_all(Q, K, V)` theek karo.** `Q` ka shape `(m, d)`, `K` ka `(n, d)` aur `V` ka `(n, p)` hai, sab float64. Map `W`, shape `(m, n)`, aur mixes `O`, shape `(m, p)`, return karo. Scores ko kisi cheez se divide nahi karna. Scores bade ho sakte hain (1000 ke paar), tab bhi jawab sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
