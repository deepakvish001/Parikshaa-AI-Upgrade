Attention outputs par loss ka gradient diya hai; `Q`, `K` aur `V` ke gradients return karo.

`n` listeners aur `m` speakers hain. Outputs (notes) aise bane the:

$$S = \frac{Q K^\top}{\sqrt{d}} \qquad A = \text{softmax}(S) \qquad Out = A V$$

Softmax $S$ ki har row par chalta hai, aur sirf un speakers par jinhe sunna is listener ko **allowed** hai; baaki saare weights exact 0 hain. Jis listener ko koi allowed nahi, uske saare weights 0 hain aur note 0 ki row hai.

Loss $L$ ek number hai jo notes par nirbhar hai. Tumhe wo nahi dikhta, sirf notes par uska gradient, jo batata hai ki unka koi number badhe to $L$ kitni tezi se badhta hai:

$$G_{ic} = \frac{\partial L}{\partial Out_{ic}}$$

**`share_blame(Q, K, V, allow, G)` likho.** Arrays ye hain:

- `Q`: floats, shape `(n, d)`; `K`: floats, shape `(m, d)`; `V`: floats, shape `(m, p)`
- `allow`: booleans, shape `(n, m)`; `allow[i, j]` true hai jab listener `i` speaker `j` ko sun sakta hai
- `G`: floats, shape `(n, p)`

**Teen float arrays return karo**, `Q`, `K` aur `V` ke liye $L$ ke gradients, har ek apne array ki shape me. Scores 800 tak bade ho sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
