**Interviewer:** "Ye chhota network seekhta to hai, par kharab. Maine har weight ko thoda sa hilaya aur loss ke badlaav ko apne code ke slopes se milaya. `w2` aur `b2` ke liye dono milte hain. `w1` aur `b1` ke liye zyadatar nahi milte. Kuch cases kismat se milte hain. Ise theek karo."

Network ye hai. $X$ mein `d` inputs ki `n` rows hain aur $Y$ mein `m` targets ki `n` rows.

$$Z = X W_1 + b_1, \quad H = \max(Z, 0), \quad P = H W_2 + b_2$$

Maximum har number par alag liya jaata hai, aur $b_1$ aur $b_2$ har row mein jodte hain. Loss hai

$$L = \frac{1}{n} \sum_{i=1}^{n} \frac{1}{2} \|P_i - Y_i\|^2$$

**Slope** matlab $\partial L / \partial w$: ek number $w$ badle aur baaki sab ruke rahen to loss kitni tezi se badalta hai. Jahan $Z$ ka number theek 0 ho, wahan $\max(z, 0)$ ka slope 0 lo.

**`loss_and_slopes(x, y, w1, b1, w2, b2)` ko theek karo.** Shapes hain `(n, d)`, `(n, m)`, `(d, h)`, `(h,)`, `(h, m)` aur `(m,)`. Loss aur `w1`, `b1`, `w2`, `b2` ke slopes return karo, har ek apne array ke shape mein. Inputs ko mat badalna.

Starter mein poora toota hua program hai. "Loss sahi hai, aur aakhri do slopes bhi. Galti ek se zyada hai."
