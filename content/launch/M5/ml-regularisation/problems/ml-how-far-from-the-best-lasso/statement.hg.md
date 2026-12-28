Ek company model ke bane banaye weights bechti hai aur kehti hai: "Ye lagbhag sabse achhe hain." Wo kaise bane, tum nahi dekh sakte, aur dobara training mein poori raat lagegi. Par achha certificate ek pal mein jaancha ja sakta hai.

$n$ rows aur price $\lambda > 0$ ke liye weights $w$ ki cost ye hai:

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

$n$ numbers wala vector $u$ **allowed** hai agar $X$ ke **har** column $x_j$ ke liye $|x_j \cdot u| \le n \lambda$ ho. Allowed $u$ ke liye maano

$$B(u) = \frac{1}{n} \, y \cdot u - \frac{1}{2n} \|u\|^2$$

Kaam ki baat ye hai: har allowed $u$ aur **saare** weights $w'$ ke liye $B(u) \le C(w')$, sabse achhe weights ke liye bhi. Isliye agar tumhe aisa allowed $u$ mile jiska $B(u)$ $C(w)$ ke paas ho, to $w$ sabse achhi cost ke paas hai, use kisi ne bhi banaya ho.

Dhoondhne ki achhi jagah bacha hua $r = y - Xw$ hai. Par $r$ khud aksar allowed nahi hota, isliye uske saare multiples dekho: $u = c \, r$, jahan $c$ koi bhi real number hai, negative bhi.

**`certify(X, y, lam, W)` likho.** `X` ki shape `(n, d)` hai, `y` ki shape `(n,)`, aur `W` ki shape `(m, d)`: har row weights ka ek offer hai. Shape `(m, 3)` ka array return karo, har offer ke teen numbers ke saath:

- uski cost $C(w)$,
- uska bound: un saare $c$ par **sabse bada** $B(c \, r)$ jinke liye $c \, r$ allowed hai,
- uska gap: cost minus bound.

Agar $\|r\|^2 \le 0.000000000001$ ho, to bache hue ko 0 maano; tab bound 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
