Neeche mud sakne wali quadratic par quasi-Newton method chalao, `slope` ke zyada se zyada `steps + 1` calls ke saath.

`slope(x)` `d` numbers ka array $A x - b$ lautata hai, jo $f(x) = \tfrac{1}{2} x^\top A x - b^\top x$ ka gradient hai; $A$ symmetric hai aur dikhta nahi. $A$ ki kuch dishaein neeche mud sakti hain.

`d` × `d` table $H$ rakho, shuru me identity. $g = \text{slope}(x)$ lekar ek step:

1. $\|g\| \le \text{tol}$ ho to ruko.
2. Disha $p = -H g$, bend $c = p^\top A p$.
3. $c > 10^{-9} \, p^\top p$ ho to line $x + \alpha p$ par $f$ ke sabse neeche point par jao; warna $\alpha = 1$.
4. $s$ $x$ ka badlav aur $y$ slope ka: $c$ step 3 me pass hua ho to $H$ ko us eklaute symmetric $H'$ se badlo jisme $H' y = s$ aur $s$ se right angle wale saare $u$, $v$ ke liye $u^\top H' v = u^\top H v$. Warna $H$ wahi.

**`tune_ropes(slope, x, probe, steps, tol)` likho.** `x`, `probe` shape `(d,)` ke float arrays hain; zyada se zyada `steps` steps.

**Shape `(d,)` ke do arrays return karo:** aakhri $x$, aur aakhri $H$ se $H \cdot \text{probe}$.

Inputs ko mat badalna. Ek bhi zyada call program khatam kar deta hai.
