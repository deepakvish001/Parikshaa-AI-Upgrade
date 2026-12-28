Class ki charcha ke baad har listener ke paas ek note hai, jo speakers ki baaton ka mix hai. Teacher notes check karke batati hai ki unka har number kaise badalna chahiye. Ab ye blame wapas jaana hai: sawaalon tak, keys tak aur boli gayi baaton tak.

`n` listeners hain aur `m` speakers. Notes aise bane the:

$$S = \frac{Q K^\top}{\sqrt{d}} \qquad A = \text{softmax}(S) \qquad Out = A V$$

Softmax $S$ ki har row ke saath chalta hai, aur sirf un speakers par jinhe sunne ki is listener ko **ijaazat** hai; baaki saare weights bilkul 0 hain. Jis listener ko kisi ki ijaazat nahi, uske saare weights 0 hain aur uska note 0 ki row hai.

Loss $L$ ek number hai jo notes par tika hai. Wo tumhe nahi dikhta, sirf notes par uska **gradient** dikhta hai, yaani notes ka koi number badhe to $L$ kitni tezi se badhta hai:

$$G_{ic} = \frac{\partial L}{\partial Out_{ic}}$$

**`share_blame(Q, K, V, allow, G)` likho.** Arrays ye hain:

- `Q`: floats, shape `(n, d)`; `K`: floats, shape `(m, d)`; `V`: floats, shape `(m, p)`
- `allow`: booleans, shape `(n, m)`; `allow[i, j]` true hai jab listener `i` speaker `j` ko sun sakta hai
- `G`: floats, shape `(n, p)`

Teen float arrays return karo: `Q`, `K` aur `V` ke liye $L$ ke gradients, har ek apne array ke shape mein. Scores 800 tak bade ho sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
