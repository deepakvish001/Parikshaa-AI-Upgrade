Kai clues se aam ke crates ka least-squares price model nikaalo. Crate $i$ ke $d$ clues $x_{i1}, \ldots, x_{id}$ hain, aur guess hai

$$\hat{y}_i = b + w_1 x_{i1} + w_2 x_{i2} + \ldots + w_d x_{id}$$

$b$ **base price** hai aur $w_j$ ek clue ka **weight**. $y_i$ asli price ho to wo numbers chahiye jo $\sum (y_i - \hat{y}_i)^2$ ko sabse chhota karein.

Clues se pehle ones ka column lagao aur table ko $A$ kaho ($n$ rows, $d + 1$ columns). $b$ aur weights ko list $\theta$ mein rakho, base price pehle, aur asli prices list $y$ mein. Best $\theta$ par

$$A^\top (y - A\theta) = 0$$

Ye $d + 1$ unknowns wali $d + 1$ equations hain. $A^\top$ matlab $A$ ki rows aur columns badal di hui.

**`price_from_clues(X, y, X_new)` likho.** `X` ka shape `(n, d)` (clues), `y` ka `(n,)` (prices), aur `X_new` ka `(m, d)`: bina bike crates. **Do 1-D arrays return karo:** `d + 1` lambai ka `theta`, base price pehle, aur `m` guessed prices. Data mein hamesha theek ek best jawab hota hai.
