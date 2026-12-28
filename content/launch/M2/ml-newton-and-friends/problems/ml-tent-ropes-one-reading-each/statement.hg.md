Shaadi ka ek tent `d` rassiyon par khada hai. Rassiyon ki settings ki list `x` ke liye `slope(x)` saare gauges padhta hai aur `d` numbers ka array deta hai. Builder ko sirf itna pata hai: ek symmetric table $A$ aur ek vector $b$ hain jinse

$$\text{slope}(x) = A x - b$$

aur ye strain $f(x) = \tfrac{1}{2} x^\top A x - b^\top x$ ka gradient hai. $A$ ya $b$ koi nahi dekh sakta. $A$ mein aisi directions bhi ho sakti hain jinme strain neeche ki taraf mudta hai. **Ek reading mein ek ghanta lagta hai: `steps` steps ke saath tum `slope` ko kul zyada se zyada `steps + 1` baar call kar sakte ho.**

Builder ek `d` by `d` table $H$ rakhta hai, jo shuru mein identity hai. $g = \text{slope}(x)$ ke saath ek step ye hai:

1. Agar $\|g\| \le \text{tol}$ ho, to ruk jao.
2. Direction $p = -H g$ lo aur uska bend $c = p^\top A p$.
3. Agar $c > 10^{-9} \, p^\top p$ ho, to line $x + \alpha p$ par $f$ ke sabse neeche point par jao. Nahi to koi kaam ka sabse neeche point nahi hai: $\alpha = 1$ lo.
4. Is step mein $x$ ka badlaav $s$ hai aur slope ka badlaav $y$. Agar $c$ ne 3 ka test paas kiya, to $H$ ki jagah wo akeli symmetric table $H'$ rakho jisme ye do baatein hain: $H' y = s$, aur $s$ se right angle par rehne wale saare vectors $u$, $v$ ke liye $u^\top H' v = u^\top H v$. Agar $c$ paas nahi hua, to $H$ wahi rehti hai.

**`tune_ropes(slope, x, probe, steps, tol)` likho.** `x` aur `probe` shape `(d,)` ke float arrays hain. Zyada se zyada `steps` steps karo. Shape `(d,)` ke do arrays return karo: aakhri settings, aur aakhri $H$ ke saath $H \cdot \text{probe}$, yaani us hawa ke liye table ki salaah. Inputs ko mat badalna. Ek bhi call zyada hui to program khatam ho jaata hai.
