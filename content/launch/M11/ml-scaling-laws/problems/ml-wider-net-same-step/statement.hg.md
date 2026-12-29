Plain ya **muP** weights wale teen-layer linear net par ek gradient step karo, aur output aur uska change batao. Team width $n_0$ wale patle model par learning rate tune karti hai aur chahti hai ki wahi width $n$ par bhi chale.

$$h_1 = W x, \quad h_2 = U h_1, \quad f = v^\top h_2$$

Yahan $x$ me $d$ numbers hain, $W$ $n \times d$ hai (**input** layer), $U$ $n \times n$ hai (**hidden** layer) aur $v$ me $n$ numbers hain (**output** layer). Raw numbers $Z_{W}$, $Z_{U}$, $z_{v}$ milte hain aur unse weights do me se ek tareeke se banate ho: **plain**, ya **muP** (maximal update parametrisation). $m = n / n_0$ likho.

| layer | plain: weight | plain: rate | muP: weight | muP: rate |
|---|---|---|---|---|
| input | $Z_W / \sqrt{d}$ | $\eta$ | $Z_W / \sqrt{d}$ | $\eta \cdot m$ |
| hidden | $Z_U / \sqrt{n}$ | $\eta$ | $Z_U / \sqrt{n}$ | $\eta$ |
| output | $z_v / \sqrt{n}$ | $\eta$ | $z_v \cdot \sqrt{n_0} / n$ | $\eta / m$ |

Phir ek example $(x, y)$ ke liye loss $\ell = \frac{1}{2}(f - y)^2$ par gradient descent ka **ek step** lo: har layer apni rate guna apne gradient se hilti hai, aur **saare gradients purane weights par** lete hain. $g = f - y$ ke saath:

$$\frac{\partial \ell}{\partial v} = g \, h_2, \quad \frac{\partial \ell}{\partial U} = g \, v \, h_1^\top, \quad \frac{\partial \ell}{\partial W} = g \, (U^\top v) \, x^\top$$

**`one_step(ZW, ZU, zv, x, y, n0, eta, way)` likho**, jahan `way` `"plain"` ya `"mup"` hai. Step se pehle ka output $f$ aur usi $x$ par step se hua change $f_{new} - f$ return karo. Inputs ko mat badalna.

Plain weights me change width ke saath badhta hai; muP me lagbhag wahi rehta hai, isliye patle model ki rate ab bhi fit hoti hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
