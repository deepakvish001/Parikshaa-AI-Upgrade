Starter ka **`even_attention(Q, K, V, g, eps)` theek karo**. Ye queries aur keys ko barabar lambai ka banata hai (taaki scores na phatein), aur har head ka ek seekha hua number batata hai ki attention kitni tez ho sakti hai.

`Q` ki shape `(n, H * s)` hai, `K` ki `(m, H * s)` aur `V` ki `(m, H * p)`. Columns order me `H` heads me kate hain: pehle `s` (ya `p`) columns head 0 ke hain. Head $h$ ke liye function ko ye nikaalna **chahiye**

$$\hat{q}_i = \frac{q_i}{\max(\|q_i\|, \epsilon)}, \qquad \hat{k}_j = \frac{k_j}{\max(\|k_j\|, \epsilon)}$$

$$a_{ij} = \text{softmax}_j\left(g_h \, \hat{q}_i \cdot \hat{k}_j\right), \qquad o_i = \sum_j a_{ij} v_j$$

jahan $q_i$, $k_j$ aur $v_j$ us head me token $i$ ya $j$ ke hisse hain, $\|x\|$ squares ke sum ka root hai, $\epsilon$ `eps` hai, aur $g_h$ head ka apna number `g[h]`. Koi token chhupa nahi, aur $\sqrt{s}$ kahin nahi hai.

Abhi do cheezein galat hain:

- ek head aur aam vectors ke saath outputs sahi hain, par kai heads ke saath attention zarurat se zyada flat hai, tab bhi jab head ki query aur key ek hi taraf point karein;
- padding token, jiske saare numbers zero hain, outputs ko `nan` bana deta hai.

Ye saare heads ke outputs saath saath return karta hai, shape `(n, H * p)`. `H`, `g` ki length hai. Inputs ko mat badalna.
