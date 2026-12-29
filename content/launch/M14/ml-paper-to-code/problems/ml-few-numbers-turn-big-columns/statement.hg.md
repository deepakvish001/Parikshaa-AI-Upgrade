DoRA banao: low-rank update har column ki **disha** tay karta hai, aur ek trained number uski **lambai**.

**Teen functions likho**, har ek pehle wale ko use karta hai:

- `adapted(w0, a, b, m, alpha)` $V$, lambaiyan $n$ aur $W$ return karta hai.
- `gradients(w0, a, b, m, alpha, x, y, mode)` loss aur `m`, `a`, `b` ke gradients return karta hai, isi order mein.
- `dora_step(w0, a, b, m, alpha, x, y, mode, lr)` loss, teeno gradients aur ek step ke baad ka loss return karta hai.

$W_0$ `(d, k)` frozen hai. Trained: $A$ `(r, k)`, $B$ `(d, r)`, $m$ mein `k` numbers. Scale $\alpha / r$ ke saath:

$$V = W_0 + \frac{\alpha}{r} \cdot B A$$

$n_j$, $V$ ke **column** $j$ ki Euclidean lambai:

$$W_{ij} = m_j \cdot \frac{V_{ij}}{n_j}$$

`x`, `y` mein har row ek input aur target, $N$ rows:

$$L = \frac{1}{2 N} \sum_{\text{inputs}} \| W x - y \|^2$$

(outputs par jod, inputs par average).

- `mode` `full`: asli gradient; $n_j$ bhi $A$, $B$ par depend karta hai.
- `mode` `frozen`: differentiate karte waqt har $n_j$ **constant** hai; forward aur loss wahi.

**Step:** $m$, $A$, $B$ apne gradient guna $-\eta$ se ek saath hilte hain. Naya loss dono modes mein naye $V$ aur **nayi** column lambaiyon se. Inputs ko mat badalna.
