**Ye program toota hua hai: bug dhoondho aur theek karo.** Training mein lambi queries aur keys attention ke scores ko bahut bada kar sakti hain. Isliye program pehle unki lambai barabar karta hai, aur har head ka ek seekha hua number batata hai ki attention kitna tez ho sakta hai.

`Q` ka shape `(n, H * s)` hai, `K` ka `(m, H * s)` aur `V` ka `(m, H * p)`. Columns kram se `H` heads mein kate hain: pehle `s` (ya `p`) columns head 0 ke hain. Head $h$ ke liye function ko ye nikaalna **chahiye**:

$$\hat{q}_i = \frac{q_i}{\max(\|q_i\|, \epsilon)}, \qquad \hat{k}_j = \frac{k_j}{\max(\|k_j\|, \epsilon)}$$

$$a_{ij} = \text{softmax}_j\left(g_h \, \hat{q}_i \cdot \hat{k}_j\right), \qquad o_i = \sum_j a_{ij} v_j$$

Yahan $q_i$, $k_j$ aur $v_j$ token $i$ ya $j$ ke **us head wale** hisse hain, $\|x\|$ squares ke sum ka root hai, $\epsilon$ `eps` hai, aur $g_h$ us head ka apna number `g[h]` hai. Koi token chhupa nahi hai, aur $\sqrt{s}$ kahin nahi hai.

Team do baatein batati hai:

- ek head aur aam vectors hon to outputs sahi hain, par kai heads hon to attention jitna hona chahiye usse zyada sapaat hai, tab bhi jab kisi head ki query aur key ek hi disha mein hon;
- padding token, jiske saare numbers zero hain, outputs ko `nan` bana deta hai.

Starter mein **`even_attention(Q, K, V, g, eps)` ko theek karo.** Ye saare heads ke output saath saath return karta hai, shape `(n, H * p)`. `H`, `g` ki lambai hai. Inputs ko mat badalna.
