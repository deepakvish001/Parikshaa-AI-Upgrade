Factorisation machine se predict karo aur ek gradient step lo, kaam $n \cdot k$ ki tarah badhe, $n^2$ ki tarah nahi.

Trip `n` numbers ki row hai, $y$ kitni bhari thi. Column $i$ ka weight $w_i$ aur `k` numbers ki row $v_i$; jode $i, j$ ka weight $v_i \cdot v_j$:

$$\hat y(x) = w_0 + \sum_i w_i x_i + \sum_{i < j} (v_i \cdot v_j) \, x_i x_j$$

**Alag** columns ka har joda ek baar. `m` trips par:

$$L = \frac{1}{2m} \sum_{r=1}^{m} (\hat y_r - y_r)^2 + \frac{\text{reg}}{2} \left( \sum_i w_i^2 + \sum_i \|v_i\|^2 \right)$$

$w_0$ penalty mein nahi.

**`pair_model_step(X, y, w0, w, V, rate, reg)` likho.** `X` ka shape `(m, n)`, `y` `(m,)`, `w` `(n,)`, `V` `(n, k)`. **Chaar cheezein return karo:** step se **pehle** saari trips ke guesses, aur **ek** step ke baad naye `w0`, `w`, `V`, new = old − rate · $L$ ka slope, slopes purane numbers par. Inputs mat badalna.

2000 columns ho sakte hain, yaani har trip mein lagbhag do million jode.
