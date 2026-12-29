Chhote array operations ki tape chalao aur har input ke liye aakhri output ka gradient return karo.

Har step ek naya 1-D array banata hai aur **pehle** ke results use kar sakta hai (steps 0 se):

- `("given", a)`: array `a`.
- `("add", i, j)`, `("sub", i, j)`, `("mul", i, j)`: steps `i` aur `j` ke results entry-by-entry; `i` aur `j` same ho sakte hain.
- `("relu", i)`: har entry par $\max(0, v)$, theek 0 par slope 0.
- `("tanh", i)`: $\tanh(v)$, slope $1 - \tanh(v)^2$.
- `("scale", i, c)`: har entry guna `c`.
- `("sum", i)`: ek entry ka array, saari entries ka jod.

`add`, `sub`, `mul` mein arrays ki lambai barabar, ya ek ki 1, jo doosre ki har entry par **phail** jaata hai. Ek result kai baad ke steps, ek, ya koi nahi use kar sakta hai. Aakhri step ki lambai 1; uska number $L$.

**`tape_gradients(steps)` likho.** **$L$ aur ek list return karo** jisme har `given` step ka ek array, tape ke kram mein: uski entries ke liye $L$ ka gradient, `a` jitni lambai (jis entry par $L$ nirbhar nahi wahan 0). Inputs mat badalna.
