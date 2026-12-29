**Momentum encoder** aur `Q` purani keys ke ring buffer ke saath train karo (MoCo jaisa).

Do models `(D, d)`: train hone wala **asker** $A$ aur **keeper** $B$, jo $A$ ki copy se shuru hota hai. `S` steps mein har ek mein `left[s]`, `right[s]`, shape `(n, D)`, hain, aur ye order mein hota hai:

1. **Read.** $u_b = \text{left}_b \, A$, $q_b = u_b / \|u_b\|$. Key $k_b$: unit kiya $\text{right}_b \, B$.
2. **Loss**, apni key aur ring mein abhi maujood saari keys $r$ ke against (sirf bhare slots, doosri nayi keys nahi), `n` par mean

$$\ell_b = -\log \frac{e^{q_b \cdot k_b / T}}{e^{q_b \cdot k_b / T} + \sum_{r} e^{q_b \cdot r / T}}$$

3. **Learn.** $p_b$ apni key ka share, $p_{br}$ ring key $r$ ka:

$$e_b = \frac{1}{T}\left(p_b k_b + \sum_{r} p_{br} r - k_b\right), \qquad G = \frac{1}{n} \sum_{b} \text{left}_b^{\top} \, \frac{e_b - (e_b \cdot q_b) \, q_b}{\|u_b\|}$$

aur $A \leftarrow A - lr \cdot G$ ($\text{left}_b^{\top}$ column, fraction row). Keys mein gradient nahi.
4. **Follow.** $B \leftarrow m \cdot B + (1 - m) \cdot A$, naye $A$ se.
5. **Store.** `n` nayi keys picture order mein ek ek karke jaati hain; sabse pehli key slot 0 mein, slot `Q - 1` ke baad phir 0. Wo purani ki jagah leti hain. `n`, `Q` se zyada ho sakta hai.

Normalise se pehle `0.000000000001` se chhoti row zeros ban jaati hai; wo $u_b$ ho to picture $G$ mein kuch nahi jodti lekin `n` mein gini jaati hai.

**`train_with_ring(A, left, right, Q, m, lr, T)` likho.** `left`, `right` `(S, n, D)`. `S` losses, final ring `(Q, d)` (kabhi na bhare slots zeros) aur agli key ka slot return karo. Inputs ko mat badalna.
