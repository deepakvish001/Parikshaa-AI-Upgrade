Seedhi line ka ek hi slope hota hai. Curve mudta hai, isliye uska slope har point par alag hota hai. Kisi curve $f$ ka slope point $x$ par andaaze se nikaalne ka seedha tareeka: ek chhota step $h$ aage jao, aur dono points ke beech ki seedhi line ka slope lo.

$$\text{guess} = \frac{f(x + h) - f(x)}{h}$$

Hamara curve ye hai

$$f(x) = a x^3 + b x^2 + c x + d$$

Is curve ka $x$ par **exact** slope pata hai. Ise jaisa diya hai waisa hi use karo; aage ka ek problem dikhata hai ki ye kahan se aata hai:

$$\text{exact} = 3 a x^2 + 2 b x + c$$

**Gap** ka matlab $\text{guess} - \text{exact}$ hai. Guess zyada ho to gap 0 se upar hota hai, aur guess kam ho to 0 se neeche.

**`step_slopes(a, b, c, d, x, steps)` likho.** Pehle paanch floats hain aur `steps` `m` step sizes ka 1-D float array hai, sab 0 se bade. Length `m` ki do rows (lists ya arrays) return karo: guesses aur gaps, har step size ke liye ek, `steps` ke hi kram mein. `steps` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
