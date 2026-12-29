`B` ke har column $b$ ke liye regularised least squares ke Krylov subspace me best point dhundo, jaldi ruk kar.

$$f(w) = \tfrac{1}{2} \, w^\top M w - b^\top w, \qquad M = X^\top X + \lambda I$$

`X` me har din ki ek row aur `d` columns. `d` 20000 tak ho to `d` × `d` float table ko 3.2 GB chahiye; judge 256 MB deta hai.

$j$ **rounds** baad jagah sirf ye vectors use kar sakti hai:

$$c_1 b + c_2 M b + c_3 M^2 b + \dots + c_j M^{j-1} b$$

$c_i$ koi bhi numbers. $w_j$ in me sabse chhote $f$ wala (theek ek) hai; $w_0 = 0$.

Jagah pehle aise $j$ (0 bhi gino) par **rukti** hai jahan $\|b - M w_j\| \le \text{tol} \cdot \|b\|$, ya $j = \text{rounds}$ par. Har jagah alag rukti hai aur baaki chalte rahein to apna $w_j$ rakhti hai.

**`best_in_reach(X, lam, B, tol, rounds)` likho.** `X` `(n, d)`, `B` `(d, k)`, har jagah ka ek column.

**Shape `(d, k)` ka float array return karo** jiske columns wo $w_j$ hain jahan har ek ruka. `B` ka zero column zeros deta hai. Inputs ko mat badalna.
