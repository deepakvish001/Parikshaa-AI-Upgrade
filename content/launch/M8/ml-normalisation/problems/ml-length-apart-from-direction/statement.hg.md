Ek dense layer mein `K` output units hain. Unit $i$ ki weight row $w_i$ mein `D` numbers hain. Yahan $w_i$ khud kahin store nahi hoti. Layer ek number $g_i$ rakhti hai, jo **lambai** tay karta hai, aur ek row $v_i$, jiski sirf **disha** ginti hai:

$$w_i = g_i \cdot \frac{v_i}{\|v_i\|} \qquad \|v_i\| = \sqrt{\sum_{j} v_{ij}^2} \qquad Y = X W^\top$$

`X` ki shape `(N, D)` hai, rows $w_i$ milkar $W$ banati hain jiski shape `(K, D)` hai, aur outputs `Y` ki shape `(N, K)` hai. Bias nahi hai.

Training ko store kiye hue numbers ke liye loss $L$ ke slopes chahiye. Baaki network `dY` wapas deta hai, jisme $\partial L / \partial Y$ hai, shape `(N, K)`. Usse un weights ka slope milta hai jo sach mein use hue:

$$\frac{\partial L}{\partial W} = dY^\top X$$

Is matrix ki row $i$ ko $r_i$ kaho. Lambai wale knob ka slope $r_i$ ka wo hissa hai jo $v_i$ ki disha mein pada hai:

$$\frac{\partial L}{\partial g_i} = \frac{r_i \cdot v_i}{\|v_i\|}$$

$v_i$ ka slope $r_i$ ka wo hissa hai jo $v_i$ ki disha wala hissa hatane par **bachta** hai, guna $g_i / \|v_i\|$. Isliye wo hamesha $v_i$ se right angle par hota hai.

**`two_knobs(X, v, g, dY)` likho.** `v` ki shape `(K, D)` aur `g` ki shape `(K,)` hai. `Y`, `g` ke slopes (shape `(K,)`) aur `v` ke slopes (shape `(K, D)`) return karo. `v` ki koi row poori zero nahi hai; $g_i$ zero ya negative ho sakta hai, aur formulas wahi rehte hain. Inputs ko mat badalna.
