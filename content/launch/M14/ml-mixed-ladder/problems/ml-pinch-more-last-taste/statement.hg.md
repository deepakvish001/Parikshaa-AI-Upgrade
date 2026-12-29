Operations ki list evaluate karo aur nikaalo ki aakhri result har input ke saath kitna badalta hai (backpropagation).

**`pinch_effect(x, steps)` likho.** `x` `n` inputs `x[0]` se `x[n-1]` ka 1-D float array hai: results `0` se `n - 1`. `steps` tuples `(op, a, b)` ki list hai; har ek pehle ke results `a` aur `b` se naya result (numbered `n`, `n + 1`, …) banata hai. Result kai baar ya kabhi use na ho sakta hai.

- `add`: `a` + `b`
- `mul`: `a` × `b`
- `max`: dono mein bada
- `tanh`: `a` ka $\tanh$ (`b`, `a` ko dohrata hai, koi matlab nahi)

Aakhri result $r$ ho to:

$$\text{pull}_i = \frac{\partial r}{\partial x_i}$$

`max` do barabar results compare kare to derivative sirf `a` se jaata hai.

**Aakhri result aur `n` pulls ka array return karo.** Inputs ko mat badalna.
