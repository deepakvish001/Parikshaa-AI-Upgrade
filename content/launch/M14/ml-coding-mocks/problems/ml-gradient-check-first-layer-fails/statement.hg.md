`loss_and_slopes(x, y, w1, b1, w2, b2)` theek karo, jo do-layer network ka loss aur gradients deta hai. Numerical check `w2` aur `b2` par match karta hai, par `w1` aur `b1` par zyaadatar nahi. Loss aur aakhri do gradients sahi hain; ek se zyada galti hai.

Shapes: `x` `(n, d)`, `y` `(n, m)`, `w1` `(d, h)`, `b1` `(h,)`, `w2` `(h, m)`, `b2` `(m,)`.

$$Z = X W_1 + b_1, \quad H = \max(Z, 0), \quad P = H W_2 + b_2$$

Maximum number-number par hai; $b_1$, $b_2$ har row mein judte hain.

$$L = \frac{1}{n} \sum_{i=1}^{n} \frac{1}{2} \|P_i - Y_i\|^2$$

**Slope** $\partial L / \partial w$ hai. Jahan $Z$ ka koi number theek 0 ho, wahan $\max(z, 0)$ ka slope 0 lo.

**Loss aur `w1`, `b1`, `w2`, `b2` ke slopes return karo**, har ek apne array ki shape mein. Inputs ko mat badalna.
