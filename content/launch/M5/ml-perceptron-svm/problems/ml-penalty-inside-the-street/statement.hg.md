Kai borders ko unhi rows par compare kiya jaata hai. Border ke weights $w$ aur ek bias $b$ hote hain. Row $i$ ka label $y_i$ (`1` ya `-1`) hai aur uska margin hai

$$m_i = y_i\,(w \cdot x_i + b)$$

Sirf sahi side par hona kaafi nahi hai. Jis row ka $m_i$ 1 se kam hai, wo border ke aas paas ki street ke andar khadi hai aur $1 - m_i$ deti hai. Jis row ka $m_i$ 1 ya zyada hai, wo kuch nahi deti. Lambe weights par penalty $\lambda$ (argument `lam`) ke saath border ki cost hai

$$J(w, b) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - m_i)$$

Yahan $n$ rows ki ginti hai aur $\|w\|^2$ weights ke squares ka sum. Bias par penalty nahi hai. Border sudharne ke liye $J$ ki slope chahiye: weights ke liye $g_w$ aur bias ke liye $g_b$. Payment mein $m_i = 1$ par ek kona hai, aur wahan slope tay nahi hoti. Isliye har row ko slope ka ek hissa $a_i$ milta hai:

- $a_i = 1$ jab $m_i < 1$ ho;
- $a_i = 0$ jab $m_i > 1$ ho;
- $a_i$ = `corner` jab $m_i$ theek 1 ho, jahan `corner` 0 se 1 tak ka diya hua number hai.

$$g_w = \lambda w - \frac{1}{n}\sum_{i=1}^{n} a_i\,y_i\,x_i, \qquad g_b = -\frac{1}{n}\sum_{i=1}^{n} a_i\,y_i$$

**`street_penalty(X, y, W, B, lam, corner)` likho.** `X` ka shape `(n, d)` hai aur `y` ka `(n,)`. `W`, shape `(m, d)`, ki row `k` aur `B`, shape `(m,)`, ki entry `k` milkar border number `k` hain. `J` return karo, shape `(m,)`, weights ki slopes, shape `(m, d)`, aur biases ki slopes, shape `(m,)`. Bade test mein row aur border ke 3,600,000 tak pairs hote hain. Inputs ko mat badalna.
