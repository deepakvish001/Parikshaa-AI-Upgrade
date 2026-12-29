Ek hidden layer aur **batch normalisation** wale network ke scoring function mein **bug dhoondho**. Clip `X`, shape `(n, d)`, ki ek row $x$ hai.

`net` ek dictionary hai: `A` (shape `(d, h)`), `v` (shape `(h,)`) aur number `c` weights hain; `mean` aur `var` (shape `(h,)`) hidden units ke running mean aur variance hain; `rate` ek number $r$ hai.

**`learn(net, X)` sahi hai aur waisa hi rehta hai.** Wo learning batch leta hai, $H = XA$ nikaalta hai, har column ka mean $\mu$ aur variance $\sigma^2$ (rows ki ginti se divide), aur running values hilata hai:

$$\text{mean} \leftarrow (1 - r) \cdot \text{mean} + r \cdot \mu \qquad \text{var} \leftarrow (1 - r) \cdot \text{var} + r \cdot \sigma^2$$

**`score(net, X)` ko** use ke waqt naye clips ko score karna chahiye. $h = xA$ aur $\epsilon = 0.00001$ (`EPS`) lekar, unit by unit:

$$u = \frac{h - \text{mean}}{\sqrt{\text{var} + \epsilon}} \qquad s = \sum_{j} v_j \cdot \max(u_j, 0) + c$$

Wo `n` scores ka array return karta hai. Clip ka score clip par aur jo seekha gaya us par depend karta hai, aur kisi cheez par nahi. Scoring se `net` aur `X` waise hi rehte hain.

**Log kya dekhte hain.** Wahi clip subah ek score aur shaam ko doosra paata hai. Akela bheja clip hamesha theek `c` paata hai.

**Dhoondho kya galat hai aur `score` theek karo.**
