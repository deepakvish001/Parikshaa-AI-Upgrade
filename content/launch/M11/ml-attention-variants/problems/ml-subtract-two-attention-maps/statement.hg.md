Differential attention nikaalo: har head **do** attention maps banata hai aur doosre ko pehle se ghatata hai, taaki dono me baitha shor hat jaaye.

`H` heads hain. `Q` ki row me `2 · H · d` numbers hain, head dar head. Head ke andar pehle `d` numbers pehle map ki query $q^1$ aur agle `d` doosre map ki query $q^2$ hain. `K` bhi isi tarah rakha hai. `V` ki row me `H · e` numbers hain, har head ke `e`. Har head me:

$$A^1_{ts} = \text{softmax}_{s \le t}(q^1_t \cdot k^1_s / \sqrt{d}), \qquad A^2_{ts} = \text{softmax}_{s \le t}(q^2_t \cdot k^2_s / \sqrt{d})$$

Token $t$ sirf tokens $s \le t$ sunta hai, aur har softmax unhi par chalta hai. Har head ka apna factor $\lambda$ hai, uske `d` numbers wale chaar vectors $a, b, c, g$ aur start value $\lambda_0$ se bana, jo saare heads share karte hain:

$$\lambda = \exp(a \cdot b) - \exp(c \cdot g) + \lambda_0, \qquad x_t = \sum_{s \le t} (A^1_{ts} - \lambda A^2_{ts}) \, v_s$$

Phir $x_t$ ke `e` numbers ko **har token aur har head ke liye alag** common size par laate hain, aur start value se scale karte hain:

$$o_t = (1 - \lambda_0) \cdot \frac{x_t}{\sqrt{\text{mean}(x_t^2) + 0.00001}}$$

**`difference_attention(Q, K, V, L, lam0)` likho.** `Q` aur `K` ki shape `(n, 2·H·d)` hai, `V` ki `(n, H·e)`, aur `L` ki `(H, 4, d)` jisme har head ke vectors $a, b, c, g$ isi order me hain. **Outputs return karo** heads saath saath, shape `(n, H·e)`.
