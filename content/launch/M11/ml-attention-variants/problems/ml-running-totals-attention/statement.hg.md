Aisi attention nikaalo jiska score dot product ka `exp` nahi, balki do **positive** vectors ka saada dot product hai, taaki running totals kaafi hon. Function $\phi$ har number ko ek ek karke positive banata hai:

$$\phi(x) = x + 1 \ \text{for}\ x > 0, \qquad \phi(x) = e^{x} \ \text{for}\ x \le 0$$

Token $t$ khud ko aur apne se pehle ke saare tokens ko sunta hai. Par kuch tokens padding hain: `heard[s] = 0` yaani token $s$ ko **koi nahi**, khud token $s$ bhi nahi, sunta. Query $q_t$, keys $k_s$, values $v_s$ aur `heard[s]` ke liye $h_s$ ke saath output hai

$$o_t = \frac{\sum_{s \le t} h_s \, (\phi(q_t) \cdot \phi(k_s)) \, v_s}{\sum_{s \le t} h_s \, (\phi(q_t) \cdot \phi(k_s))}$$

Jab token $t$ ke paas sunne ko koi nahi, uska output saare zeros hai. Padding token ko phir bhi un tokens se output milta hai jinhe wo sunta hai.

**`totals_attention(Q, K, V, heard)` likho.** `Q` aur `K` ki shape `(n, d)` hai, `V` ki `(n, m)`, aur `heard` `n` zeros aur ones ka integer array hai. **Outputs return karo**, shape `(n, m)`. Denominator me kuch mat jodo: wo $10^{-17}$ se chhota hokar bhi sahi ho sakta hai. Sabse bade tests me `n` by `n` numbers ki table memory me nahi aati.
