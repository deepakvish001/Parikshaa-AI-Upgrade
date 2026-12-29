Multi-head self-attention nikaalo: har **head** apne hisse ke numbers par apni chhoti attention hai, aur ant me saare heads jud jaate hain.

`X` ki shape `(b, n, d)` hai: `b` discussions, har ek me `n` words, har word ke `d` numbers. `d`, `heads` se poora bhaag hota hai, aur har head ko $s = d / \text{heads}$ numbers milte hain. Ek discussion ke liye:

$$Q = X W_Q \qquad K = X W_K \qquad V = X W_V$$

Head $a$ (0 se gina) ke paas $Q$, $K$ aur $V$ ke `s` **saath wale** columns $a \cdot s$ se $a \cdot s + s - 1$ hain; unhe $Q^{(a)}$, $K^{(a)}$, $V^{(a)}$ kaho. Uske weights aur result hain

$$A^{(a)} = \text{softmax}\left(\frac{Q^{(a)} K^{(a)\top}}{\sqrt{s}}\right) \qquad H^{(a)} = A^{(a)} V^{(a)}$$

Softmax har row par chalta hai, to har listener ke weights ka jod 1 hai. Phir results saath saath rakhe jaate hain, head 0 pehle, `d` columns wali table $H$ me, aur output $H W_O$ hai. Chaaron matrices ki shape `(d, d)` hai. Koi mask nahi.

**`many_ears(X, WQ, WK, WV, WO, heads)` likho.** **Do float arrays return karo:** `(b, n, d)` shape ka output, aur **head axis pehle** wale weights, shape `(heads, b, n, n)`: jagah `[a, c, i, j]` batati hai ki discussion `c` ke head `a` me listener `i` word `j` ko kitna sunta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
