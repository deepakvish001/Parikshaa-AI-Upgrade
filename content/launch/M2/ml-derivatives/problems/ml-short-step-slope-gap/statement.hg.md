Har step size ke liye cubic ki forward-difference slope aur exact slope se uski chook lautao.

$$\text{guess} = \frac{f(x + h) - f(x)}{h}$$

$$f(x) = a x^3 + b x^2 + c x + d$$

$x$ par exact slope hai

$$\text{exact} = 3 a x^2 + 2 b x + c$$

**Gap** $\text{guess} - \text{exact}$ hai: guess bada ho to 0 se upar, chhota ho to 0 se neeche.

**`step_slopes(a, b, c, d, x, steps)` likho.** Pehle paanch floats hain; `steps` `m` step sizes ka 1-D float array, sab 0 se upar.

**Lambai `m` ki do rows (lists ya arrays) return karo:** guesses aur gaps, `steps` ke order me. `steps` ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
