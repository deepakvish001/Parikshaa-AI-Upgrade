Adadelta banao aur ye bhi batao ki har weight kitna chala.

Har weight ke do averages rakho, 0 se: squared **gradients** ka $E$ aur squared **steps** ka $D$. Gradient $g_t$ wale step $t$ mein:

$$\Delta_t = -\frac{\sqrt{D_{t-1} + a}}{\sqrt{E_t + b}} \, g_t \qquad w_t = w_{t-1} + \Delta_t$$

$$E_t = \rho E_{t-1} + (1 - \rho) g_t^2 \qquad D_t = \rho D_{t-1} + (1 - \rho) \Delta_t^2$$

Dhyan do: move nikaalte waqt $E$ mein is step ka gradient pehle se hai, aur $D$ mein sirf **pehle wale** moves. Chhote numbers $a$ aur $b$ roots ke andar hain.

**`train(w, grads, rho, a, b)` likho.** `w` mein `d` shuru ke weights hain aur `grads` `(T, d)` hai, row 0 step 1 ke liye. `rho` $\rho$ hai. `(d,)` shape ke do arrays return karo: saare `T` steps ke baad weights, aur har weight ki **tay ki doori**, $\sum_t |\Delta_t|$. Inputs ko mat badalna.
