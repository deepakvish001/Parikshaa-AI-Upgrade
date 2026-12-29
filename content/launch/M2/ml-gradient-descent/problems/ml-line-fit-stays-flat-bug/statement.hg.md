`fit_line(x, y, rate, steps)` theek karo, jo batch gradient descent se seedhi line fit karta hai.

Line $\hat{y} = w x + b$ aur loss:

$$L(w, b) = \frac{1}{n} \sum_{i=1}^{n} (w x_i + b - y_i)^2$$

Dono 0 se shuru. Ek step saare points use karta hai: $w$ aur $b$ ki slopes, **dono abhi wali line par**, nikaalo, phir

$$w_{\text{new}} = w - \text{rate} \cdot \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b - \text{rate} \cdot \frac{\partial L}{\partial b}$$

Starter bina error ke chalta hai par **galat** hai:

- Jab `x` values ka mean 0 ho to line hamesha flat rehti hai, points kitne bhi saaf upar jaa rahe hon.
- Points (0, 1), (1, 3), (2, 5), rate 0.1: haath se ek step $w = 0.866667$, $b = 0.6$ deta hai. Program $0.6$ aur $0.48$ deta hai.

**`fit_line(x, y, rate, steps)` theek karo** taaki wo **theek `steps` steps baad `w` aur `b`, do plain numbers, return kare.** `x` ki shape `(n, 1)` hai, ek column ki table; `y` ki `(n,)`. Dono ko mat badalna. `steps = 0` par jawab 0 aur 0.

Aas paas ka program cases padhta hai aur results print karta hai.
