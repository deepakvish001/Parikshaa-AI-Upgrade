Jab columns **orthogonal** hon (`X` ke har do alag columns ke products ka jod 0 hai; lambai alag ho sakti hai), tab best Lasso weights nikaalo.

$$C(w) = \frac{1}{2} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

`X` mein har student ki row aur har cause ka column, $y$ marks, $\|v\|^2$ squares ka jod, aur $\lambda$ weight ki ek unit ki price. Price **size** $|w_j|$ par hai, square par nahi, isliye best jawab ke kuch weights theek 0 hote hain.

**`snap_weights(X, y, lam)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, dono floats, aur `lam` 0 ya zyada. `X` ka koi column saara zero nahi. **Best `w` return karo**, shape `(d,)`. Jis weight ko 0 hona chahiye wo 0 ho, chhota number nahi. Inputs mat badalna.
