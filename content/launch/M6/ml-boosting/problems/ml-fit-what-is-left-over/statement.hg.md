Residuals par ek-cut stumps boost karke baarish se yield predict karo.

Pehla guess saare `y` ka mean hai. Phir `M` rounds:

1. Training khet ka **leftover** $r_i = y_i - F(x_i)$ hai, $F$ ab tak ka guess.
2. Ek **cut** $c$ chuno. $x \le c$ wale khet left side. Har side ko apne leftovers ka mean milta hai: left $a$, right $b$.
3. $F(x)$ **har** rain value ke liye badhta hai: $x \le c$ par $\text{rate} \cdot a$, warna $\text{rate} \cdot b$.

Allowed cuts sorted `x` ki padosi **alag** values ke beech ke midpoints hain. Wo cut lo jiska $(r_i - \text{mean of its side})^2$ ka mean sabse chhota ho. `0.000000001` se kam farak wale means barabar; best ke barabar walon mein **sabse chhota** cut. Saare `x` same hon to koi cut nahi, aur guess mean hi rehta hai.

**`fit_leftovers(x, y, rate, M, ask)` likho.** `x` aur `y` ka shape `(n,)` hai, `ask` mein `q` doosre kheton ki baarish. `M` rounds ke baad ke **`q` guesses return karo**. `x` sorted nahi. Inputs mat badalna. 20000 khet aur 1000 rounds par har round kheton par Python loop bahut slow hai.
