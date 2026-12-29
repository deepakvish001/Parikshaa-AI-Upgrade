Kai candidate linear borders ke liye, unhi rows par, SVM cost aur uska subgradient nikaalo.

Border ke weights $w$ aur bias $b$ hain. Label $y_i$ (`1` ya `-1`) wali row $i$ ka margin hai

$$m_i = y_i\,(w \cdot x_i + b)$$

$m_i$ 1 se kam ho to row $1 - m_i$ deti hai; 1 ya zyada ho to kuch nahi. Penalty $\lambda$ (`lam`) ke saath cost hai

$$J(w, b) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - m_i)$$

$n$ rows ki ginti hai aur $\|w\|^2$ weights ke squares ka jod. Bias par penalty nahi. $J$ ka slope bhi chahiye: weights ke liye $g_w$ aur bias ke liye $g_b$. Payment mein $m_i = 1$ par kona hai, isliye har row ko ek hissa $a_i$ milta hai:

- $m_i < 1$ ho to $a_i = 1$;
- $m_i > 1$ ho to $a_i = 0$;
- $m_i$ theek 1 ho to $a_i$ = `corner`, jahan `corner` 0 se 1 tak diya gaya number hai.

$$g_w = \lambda w - \frac{1}{n}\sum_{i=1}^{n} a_i\,y_i\,x_i, \qquad g_b = -\frac{1}{n}\sum_{i=1}^{n} a_i\,y_i$$

**`street_penalty(X, y, W, B, lam, corner)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`. `(m, d)` shape wale `W` ki row `k` aur `(m,)` shape wale `B` ki entry `k` border `k` hain. **`(m,)` shape ka `J`, `(m, d)` shape ke weight slopes aur `(m,)` shape ke bias slopes return karo**. Bade test mein row aur border ke 3,600,000 tak jode hote hain. Inputs mat badalna.
