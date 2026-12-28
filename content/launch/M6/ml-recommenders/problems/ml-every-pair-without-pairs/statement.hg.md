Ek ferry office andaza lagata hai ki trip kitni bharegi, sau passengers mein. Trip `n` numbers ki ek row hai: Sunday hai ya nahi, baarish kitni tez hai, mela hai ya nahi, waghairah. Cheezein **saath mein** bhi asar karti hain: Sunday ki baarish naav khaali kar deti hai, school ke din ki baarish bhar deti hai. Har pair ko apna alag weight dene mein bahut zyada numbers lagenge, isliye har column $i$ ko `k` numbers ki chhoti row $v_i$ milti hai, aur pair $i, j$ ka weight $v_i \cdot v_j$ hai:

$$\hat y(x) = w_0 + \sum_i w_i x_i + \sum_{i < j} (v_i \cdot v_j) \, x_i x_j$$

Do **alag** columns ka har pair ek hi baar gina jaata hai. `m` trips par loss ye hai:

$$L = \frac{1}{2m} \sum_{r=1}^{m} (\hat y_r - y_r)^2 + \frac{\text{reg}}{2} \left( \sum_i w_i^2 + \sum_i \|v_i\|^2 \right)$$

Dhyaan do ki $w_0$ penalty mein nahi hai.

**`pair_model_step(X, y, w0, w, V, rate, reg)` likho.** `X` ka shape `(m, n)` hai, `y` ka `(m,)`, `w` ka `(n,)`, `V` ka `(n, k)`. Chaar cheezein return karo: step se **pehle** saari trips ke guesses, aur **ek** gradient step ke baad ke naye `w0`, `w` aur `V`, naya = purana − rate · $L$ ki slope. Saari slopes purane numbers par li jaati hain. Inputs ko mat badalna.

2000 columns ho sakte hain, yaani ek trip mein lagbhag do million pairs. Ek trip ka kaam $n \cdot k$ ki tarah badhna chahiye, $n^2$ ki tarah nahi. Function ke aas paas ka program cases padhta hai aur result print karta hai.
