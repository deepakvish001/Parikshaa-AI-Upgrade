Shaadi ka ek rasoiya apni recipe ko chhote steps ki list ki tarah likhta hai. Shuru mein `n` kachchi matra hain, `x[0]` se `x[n-1]`, jo result number `0` se `n - 1` hain. Har step pehle se bane results se ek naya result banata hai, jiska number `n`, `n + 1` aur aage chalta hai. Ek result kai baar use ho sakta hai, ya kabhi nahi.

Ek step `(op, a, b)` hai, jahan `a` aur `b` result numbers hain:

- `add`: result `a` plus result `b`
- `mul`: result `a` guna result `b`
- `max`: dono mein se bada
- `tanh`: result `a` ka $\tanh$ (yahan `b` sirf `a` ko dohrata hai, uska koi matlab nahi)

Rasoiya poochta hai: agar main ek kachchi matra mein bahut chhoti chutki badhaun aur baaki ko na chhedun, to chutki ki har unit par **aakhri** result $r$ kitna hilega? Kachchi matra $x_i$ ke liye ye hai

$$\text{pull}_i = \frac{\partial r}{\partial x_i}$$

Jab `max` do barabar results ko dekhe, to chutki ka asar sirf result `a` se guzarta hai.

**`pinch_effect(x, steps)` likho.** `x` 1-D float array hai aur `steps` tuples ki list. Aakhri result aur `n` pulls ka array return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
