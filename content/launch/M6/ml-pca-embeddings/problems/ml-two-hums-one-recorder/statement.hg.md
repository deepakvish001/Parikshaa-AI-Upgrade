Do sensor columns mein mili do machine ki hum ko alag karo: whiten karo, phir best rotation angle dhoondho.

**1. Whiten.** Column means ghatakar $X_c$ lo, aur

$$C = \frac{X_c^\top X_c}{n - 1}$$

Positive eigenvalues wala wo **symmetric** matrix $M$ nikaalo jisme $M C M = I$, identity. Tab $Z = X_c M$ ke columns ka variance 1 aur covariance 0.

**2. Rotate.** $k = 0, 1, \dots, m-1$ ke liye $\theta = 90 k / m$ degrees; $Z$ ke columns $z_1, z_2$ ke saath:

$$a = \cos\theta \cdot z_1 + \sin\theta \cdot z_2$$

$$b = -\sin\theta \cdot z_1 + \cos\theta \cdot z_2$$

Column $y$ ki bell curve se doori hai

$$g(y) = \frac{\text{mean}(y^4)}{\text{mean}(y^2)^2} - 3$$

(bell curve par 0). Angle ka score $|g(a)| + |g(b)|$.

**`separate_hums(X, m)` likho.** `X` ka shape `(n, 2)`. **`Z`, sabse bade score wala angle degrees mein, aur wo score return karo.** Kai angles sabse bade se `0.000000001` ke andar hon to **sabse chhota** do. `X` mat badalna.
