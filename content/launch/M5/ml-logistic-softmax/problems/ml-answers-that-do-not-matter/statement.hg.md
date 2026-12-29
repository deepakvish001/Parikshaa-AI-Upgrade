Logistic regression ka loss aur gradient theek karo. Student $i$ ke $d$ clues $x_{i1}, \dots, x_{id}$ aur result $y_i$ hain: pass 1, fail 0. Base $b$ aur weights $w_1, \dots, w_d$ ke saath score $z_i$ aur pass ka chance $p_i$:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

Loss $n$ students par jo sach mein hua uske chance ke $-\log$ ka **mean** hai, plus weights par $\lambda$ (`lam`) strength ki penalty, $b$ par kabhi nahi:

$$J = \frac{1}{n} \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \sum_{j} w_j^2$$

Program ko $J$, $\frac{\partial J}{\partial b}$ aur slopes $\frac{\partial J}{\partial w_j}$ return karne hain. Iske formulas kaagaz par check ho chuke hain aur ye kabhi error se nahi rukta. Phir bhi:

- Base ka slope hamesha sahi hai.
- Sirf ek student ho to sab sahi.
- Zyada students par loss aur weight slopes aksar galat, aur agar do students **apne results badal lein** to koi number nahi badalta.

**`loss_and_pull(X, y, b, w, lam)` theek karo.** `X` ka shape `(n, d)`, `w` ka `(d,)`, aur `b` aur `lam` numbers hain. `y` usi table se kata hai jisse `X`, uska aakhri column, aur uska shape `(n, 1)` hai. **Loss, `b` ka slope, aur weights ke slopes ka `(d,)` shape ka array return karo.** Inputs mat badalna.
