Attention un words ko bhi thoda weight de deti hai jinka koi matlab nahi. Ek ilaaj: har head **do** attention maps banata hai aur doosre ko pehle mein se ghatata hai. Jo shor dono maps mein hai wo hat jaata hai.

`H` heads hain. `Q` ki ek row mein `2 · H · d` numbers hain, head ke baad head. Ek head ke andar pehle `d` numbers pehle map ki query $q^1$ hain aur agle `d` doosre map ki query $q^2$. `K` bhi isi tarah rakha hai. `V` ki ek row mein `H · e` numbers hain, har head ke `e`. Har head mein:

$$A^1_{ts} = \text{softmax}_{s \le t}(q^1_t \cdot k^1_s / \sqrt{d}), \qquad A^2_{ts} = \text{softmax}_{s \le t}(q^2_t \cdot k^2_s / \sqrt{d})$$

Token $t$ sirf tokens $s \le t$ ko sunta hai, aur har softmax unhi par chalta hai. Har head ka apna factor $\lambda$ hai, jo uske `d` numbers wale chaar vectors $a, b, c, g$ aur start value $\lambda_0$ se banta hai. Ye start value saare heads ki ek hi hai:

$$\lambda = \exp(a \cdot b) - \exp(c \cdot g) + \lambda_0, \qquad x_t = \sum_{s \le t} (A^1_{ts} - \lambda A^2_{ts}) \, v_s$$

Phir $x_t$ ke `e` numbers ko ek jaise size par laate hain, **har token aur har head ke liye alag**, aur start value se scale karte hain:

$$o_t = (1 - \lambda_0) \cdot \frac{x_t}{\sqrt{\text{mean}(x_t^2) + 0.00001}}$$

**`difference_attention(Q, K, V, L, lam0)` likho.** `Q` aur `K` ka shape `(n, 2·H·d)` hai, `V` ka `(n, H·e)`, aur `L` ka `(H, 4, d)`, jismein har head ke vectors $a, b, c, g$ isi kram mein hain. Outputs return karo, heads ek ke baad ek, shape `(n, H·e)`.
