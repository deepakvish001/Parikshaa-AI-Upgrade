Ek attention head banao jisme har jagah sirf pehle ke asli words dekh sakti hai.

**`look_back(x, wq, wk, wv, real)` likho.** Shapes: `(n, d)`, `(d, h)`, `(d, h)`, `(d, v)`, `(n,)`. Jagah $i$ par $x_i$; `real[i]` word ke liye 1 aur blank ke liye 0 hai.

$$q_i = x_i W_q, \quad k_i = x_i W_k, \quad v_i = x_i W_v$$

Jagah $i$, jagah $j$ ko tabhi dekh sakti hai jab $j \le i$ ho **aur** $j$ word ho. Aise pairs ke liye:

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{h}}$$

$$a_{ij} = \frac{\exp(s_{ij})}{\sum_{m} \exp(s_{im})}$$

jod un jagahon $m$ par jinhe $i$ dekh sakti hai; baaki ka weight 0. Jagah $i$ ka output $\sum_j a_{ij} v_j$ hai.

- Blank jagah ko bhi output milta hai, usse pehle ke words se.
- Jagah $i$ kuch na dekh sake to uske saare weights aur output 0.
- Scores hazaaron mein ho sakte hain; jawab tab bhi normal number hona chahiye.

**Outputs `(n, v)` aur weights `(n, n)` return karo.** Inputs ko mat badalna.
