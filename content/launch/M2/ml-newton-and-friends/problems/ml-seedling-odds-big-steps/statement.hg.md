`fit_odds(X, y, lam, steps)` ko theek karo taaki full Newton steps regularised logistic regression sahi fit karein.

Row $x_i$ paudhe $i$ ke numbers hain; $y_i$ 1 agar bacha, warna 0. $z_i = x_i \cdot w$ aur $p_i = 1 / (1 + e^{-z_i})$ lekar:

$$L(w) = \sum_{i=1}^{n} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \|w\|^2$$

natural `log`, $\lambda > 0$ `lam` hai. $w$ par gradient $g$ aur Hessian $H$ se har step:

$$w_{\text{new}} = w + s, \quad H s = -g$$

Starter **galat** hai:

- ek row, akela number 1, label 1 aur `lam = 1` par haath se ek step $w = 0.4$ deta hai; program $1$;
- columns rows se zyada hon to error, ya weights bahut bade;
- rows me bade numbers hon to kuch losses `inf` ya `nan` print hote hain, jabki asli loss aam number hai.

**`fit_odds(X, y, lam, steps)` theek karo.** `X` `(n, d)`, `y` `(n,)` me 0 aur 1. $w = 0$ se shuru karo aur theek `steps` full steps lo, loss badhe tab bhi.

**Final `w`, `(d,)`, aur `steps + 1` losses return karo:** shuru ka $L$ aur har step ke baad ka. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
