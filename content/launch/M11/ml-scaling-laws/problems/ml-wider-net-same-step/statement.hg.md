Ek team patle model (width $n_0$) par learning rate tune karti hai aur chahti hai ki width $n$ tak badhne par bhi wahi rate chale. Model ek chhota net hai jisme koi mod nahi:

$$h_1 = W x, \quad h_2 = U h_1, \quad f = v^\top h_2$$

Yahan $x$ mein $d$ numbers hain, $W$ $n \times d$ hai (**input** layer), $U$ $n \times n$ hai (**hidden** layer) aur $v$ mein $n$ numbers hain (**output** layer). Tumhe kachche numbers $Z_{W}$, $Z_{U}$, $z_{v}$ milte hain aur unse weights do mein se ek tareeke se bante hain: **plain**, ya **muP** (maximal update parametrisation ka chhota naam). $m = n / n_0$ likho.

| layer | plain: weight | plain: rate | muP: weight | muP: rate |
|---|---|---|---|---|
| input | $Z_W / \sqrt{d}$ | $\eta$ | $Z_W / \sqrt{d}$ | $\eta \cdot m$ |
| hidden | $Z_U / \sqrt{n}$ | $\eta$ | $Z_U / \sqrt{n}$ | $\eta$ |
| output | $z_v / \sqrt{n}$ | $\eta$ | $z_v \cdot \sqrt{n_0} / n$ | $\eta / m$ |

Phir ek example $(x, y)$ ke loss $\ell = \frac{1}{2}(f - y)^2$ par gradient descent ka **ek step** lo: har layer apne rate guna apne gradient se hilti hai, aur **saare gradients purane weights par liye jaate hain**. $g = f - y$ ke saath:

$$\frac{\partial \ell}{\partial v} = g \, h_2, \quad \frac{\partial \ell}{\partial U} = g \, v \, h_1^\top, \quad \frac{\partial \ell}{\partial W} = g \, (U^\top v) \, x^\top$$

**`one_step(ZW, ZU, zv, x, y, n0, eta, way)` likho**, jahan `way` `"plain"` ya `"mup"` hai. Step se pehle ka output $f$ aur wo badlaav $f_{new} - f$ return karo jo step usi $x$ par laata hai. Inputs ko mat badalna.

Plain weights ke saath badlaav width ke saath badhta hai; muP ke saath lagbhag utna hi rehta hai, isliye patle model ka rate abhi bhi theek baithta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
