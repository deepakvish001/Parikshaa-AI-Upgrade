Naapo ki ek simple RNN ka aakhri state har pichhle state par abhi bhi kitna nirbhar hai. Network me shabd aur states rows hain:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad t = 1, \dots, T$$

0 se $T$ tak ke lag $l$ ke liye, aakhri state ka $l$ step pehle wale state ke saapeksh Jacobian (saare slopes ka matrix) lo. Uska **size** Frobenius norm hai, yaani uske entries ke squares ke sum ka square root:

$$S_l = \left\| \frac{\partial h_T}{\partial h_{T-l}} \right\|, \quad \|A\| = \sqrt{\sum_i \sum_j A_{ij}^2}$$

Lag 0 par matrix identity hai, isliye $S_0 = \sqrt{k}$. $\tanh(z)$ ka slope $1 - \tanh(z)^2$ hai.

**`memory_reach(X, h0, W, U, b, floor)` likho.** Ise ek sentence milta hai: `X` `(T, d)` hai, `h0` `(k,)`, `W` `(d, k)`, `U` `(k, k)`, `b` `(k,)`, aur `floor` 0 se bada number hai. **Do cheezein return karo:**

- sizes $S_0, S_1, \dots, S_T$, `T + 1` length ke array me;
- wo **sabse chhota** lag jiska size `floor` se **strictly neeche** hai, ya `-1` agar koi nahi.

Size girne ke baad dobara badh sakta hai; isse answer nahi badalta. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai. `T` 3000 tak ho sakta hai, isliye har lag ke liye dobara shuru karna bahut slow hai.
