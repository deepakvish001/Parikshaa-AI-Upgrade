Police bharti ka ek ground jaanna chahta hai ki candidate running test pass karega iska chance kya hai. `n` candidates mein se har ek ke `d` clues hain aur ek result $y_i$, pass ke liye 1 aur fail ke liye 0. Clues ke aage ek 1 rakho, yaani $a_i = (1, x_{i1}, \dots, x_{id})$, aur $v = (b, w_1, \dots, w_d)$ mein base aur weights hon. Tab

$$z_i = a_i \cdot v, \quad p_i = \frac{1}{1 + e^{-z_i}}, \quad J(v) = \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|v\|^2$$

Yahan $z_i$ score hai, $p_i$ chance aur $J$ loss. Loss candidates par **sum** hai, aur chhoti penalty $\lambda$ (`lam`) **poore** $v$ par hai, base par bhi: $\|v\|^2$ uske squares ka sum hai.

Neeche ki taraf chhote steps mein hazaaron rounds lagte. Ground ke paas sirf `steps` rounds ka time hai, isliye har round ye bhi dekhta hai ki loss kitna **mudta** hai. Ek round ye karta hai:

1. Abhi ke $v$ par slope $g$ aur mod (bend, yaani loss kitna mudta hai) $H$ nikaalo:

$$g = \sum_{i} (p_i - y_i) \, a_i + \lambda v, \quad H = \sum_{i} p_i (1 - p_i) \, a_i a_i^\top + \lambda I$$

jahan $I$ $d + 1$ rows wala identity matrix hai.

2. Wo chhalaang $\delta$ dhoondo jiske liye $H \delta = g$ ho.
3. Jab tak $J(v - \delta) > J(v) + 0.000001$ ho, chhalaang aadhi karo: $\delta$ ban jaata hai $\delta / 2$.
4. $v$ ki jagah $v - \delta$ rakho.

Pehla $v$ diya hua hai: wo **pichhle saal** ka model hai, aur wo bahut galat aur apne aap par bahut pakka ho sakta hai. Tab bahut se candidates ke liye $z_i$ 0 se bahut door hota hai, aur $p_i (1 - p_i)$ lagbhag 0 hi hota hai. Phir bhi har result finite hai.

**`newton_passes(X, y, lam, start, steps)` likho.** `X` ka shape `(n, d)` hai, 1 wale column ke bina, `y` ka shape `(n,)` hai, aur `start` ka shape `(d + 1,)`, base sabse pehle. Do arrays return karo: har round ke baad ke $J$ ki `steps` values, aur aakhri $v$, shape `(d + 1,)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
