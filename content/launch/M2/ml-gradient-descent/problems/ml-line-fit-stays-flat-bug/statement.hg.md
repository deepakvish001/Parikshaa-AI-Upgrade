Hum `n` points par ek seedhi line $\hat{y} = w x + b$ bithate hain. Loss galtiyon ke squares ka mean hai:

$$L(w, b) = \frac{1}{n} \sum_{i=1}^{n} (w x_i + b - y_i)^2$$

Yahan $w$ line ka jhukaav hai aur $b$ uski oonchai $x = 0$ par. Dono 0 se shuru hote hain. **Batch gradient descent** ka ek kadam saare points leta hai: wo $w$ ke liye loss ka slope aur $b$ ke liye slope nikalta hai, **dono abhi wali line par**, aur phir

$$w_{\text{new}} = w - \text{rate} \cdot \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b - \text{rate} \cdot \frac{\partial L}{\partial b}$$

Starter mein ek program hai jise ye karna chahiye. Wo bina error ke chalta hai, par **galat** hai:

- Jin points ki `x` values ka mean 0 hai, unke liye line hamesha flat rehti hai, chahe points kitne bhi saaf upar jaate hon.
- Points (0, 1), (1, 3), (2, 5) aur rate 0.1 par haath se ek kadam $w = 0.866667$ aur $b = 0.6$ deta hai. Program $0.6$ aur $0.48$ deta hai.

**`fit_line(x, y, rate, steps)` ko theek karo** taaki wo theek `steps` kadam ke baad `w` aur `b`, do seedhe numbers, return kare. `x` ka shape `(n, 1)` hai, ek column wali table, jaisi hamara data tool deta hai. `y` ka shape `(n,)` hai. Dono ko waisa hi rehne do. `steps = 0` ho to jawab 0 aur 0 hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
