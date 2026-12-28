Aam attention query aur key ka score unke dot product ke `exp` se banati hai. Yahan score do **positive** vectors ka seedha dot product hai. Function $\phi$ har number ko alag alag positive banata hai:

$$\phi(x) = x + 1 \ \text{for}\ x > 0, \qquad \phi(x) = e^{x} \ \text{for}\ x \le 0$$

Token $t$ khud ko aur apne se pehle ke saare tokens ko sunta hai. Par kuch tokens padding hain: `heard[s] = 0` ka matlab hai ki token $s$ ko **koi nahi** sunta, khud token $s$ bhi nahi. Query $q_t$, keys $k_s$, values $v_s$ aur `heard[s]` ke liye $h_s$ ke saath output hai

$$o_t = \frac{\sum_{s \le t} h_s \, (\phi(q_t) \cdot \phi(k_s)) \, v_s}{\sum_{s \le t} h_s \, (\phi(q_t) \cdot \phi(k_s))}$$

Jab token $t$ ke paas sunne ko koi nahi, to uska output saare zeros hai. Padding token ko bhi un tokens se output milta hai jinhe wo sunta hai.

**`totals_attention(Q, K, V, heard)` likho.** `Q` aur `K` ka shape `(n, d)` hai, `V` ka `(n, m)`, aur `heard` `n` zeros aur ones ka integer array hai. Outputs return karo, shape `(n, m)`. Denominator mein kuch mat jodo: wo $10^{-17}$ se chhota hokar bhi sahi ho sakta hai. Sabse bade tests mein `n` by `n` numbers ki table memory mein nahi aati.
