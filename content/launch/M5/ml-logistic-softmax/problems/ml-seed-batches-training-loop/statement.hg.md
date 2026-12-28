Ek kheti school ne `n` chhote plots boye aur har plot $i$ ke `d` clues $x_{i1}, \dots, x_{id}$ likhe, jaise gehraai aur paani, aur ye bhi ki beej uga ($y_i = 1$) ya nahi ($y_i = 0$). Khet mein rakha chhota computer ek base $b$ aur weights $w_1, \dots, w_d$ seekhta hai. Inse har plot ka score $z_i$ banta hai, aur usse ugne ka chance $p_i$:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

Wo saare plots ek saath nahi rakh sakta, isliye ek baar mein thode se plots se seekhta hai. Rules ye hain:

- Shuru mein $b$ aur saare weights 0 hain.
- Kul `passes` passes hain. Har pass saare plots ko ek baar dekhta hai, list `order` ke kram mein, par pass $e = 0, 1, 2, \dots$ us list mein `e * shift` jagah aage se shuru hota hai aur ant se ghoom kar shuruaat par aata hai.
- Ek pass ke plots `batch` plots ke batches mein kaate jaate hain. Pass ka aakhri batch **chhota** ho sakta hai. Koi batch agle pass mein nahi jaata.
- $|S|$ plots wale batch $S$ ke liye saare chances **pehle** nikaale jaate hain. Phir $b$ aur saare weights ek saath badalte hain:

$$b^{\text{new}} = b - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i), \quad w_j^{\text{new}} = w_j - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i) \, x_{ij}$$

jahan $r$ learning rate `rate` hai.

- Har pass ke baad loss **saare** `n` plots par $\log(1 + e^{z_i}) - y_i z_i$ ka mean hai, us waqt ke $b$ aur $w$ ke saath (natural logarithm).

**`train(X, y, order, batch, passes, shift, rate)` likho.** `X` ka shape `(n, d)` hai, `y` ka shape `(n,)`, aur `order` mein 0 se `n - 1` tak ka har row number ek baar hai. Teen cheezein return karo: har pass ke baad ke loss ka array, aakhri `b`, aur aakhri `d` weights ka array. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
