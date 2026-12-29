Pichhle saal ke weights se shuru karke thode damped Newton rounds mein ridge penalty wali logistic regression fit karo.

`n` candidates mein har ek ke `d` clues aur result $y_i$ hain: pass 1, fail 0. Clues ke aage 1 lagao, $a_i = (1, x_{i1}, \dots, x_{id})$, aur $v = (b, w_1, \dots, w_d)$ lo. Phir

$$z_i = a_i \cdot v, \quad p_i = \frac{1}{1 + e^{-z_i}}, \quad J(v) = \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|v\|^2$$

Loss $J$ candidates par **jod** hai, aur penalty $\lambda$ (`lam`) **poore** $v$ par, base par bhi.

Sirf `steps` rounds hain. Ek round:

1. Abhi ke $v$ par slope aur bend nikaalo, $I$ $d + 1$ rows ki identity hai:

$$g = \sum_{i} (p_i - y_i) \, a_i + \lambda v, \quad H = \sum_{i} p_i (1 - p_i) \, a_i a_i^\top + \lambda I$$

2. Jump $\delta$ nikaalo jisme $H \delta = g$.
3. Jab tak $J(v - \delta) > J(v) + 0.000001$, jump aadha karo: $\delta$ ko $\delta / 2$ banao.
4. $v$ ki jagah $v - \delta$ rakho.

Pehla $v$ bahut galat aur khud par bahut pakka ho sakta hai, isliye $p_i (1 - p_i)$ lagbhag 0 ho sakta hai. Har result phir bhi finite hota hai.

**`newton_passes(X, y, lam, start, steps)` likho.** `X` ka shape `(n, d)` hai bina 1s wale column ke, `y` ka `(n,)`, `start` ka `(d + 1,)` base pehle. **Do arrays return karo:** har round ke baad $J$ ki `steps` values, aur aakhri $v$, shape `(d + 1,)`. Inputs mat badalna.
