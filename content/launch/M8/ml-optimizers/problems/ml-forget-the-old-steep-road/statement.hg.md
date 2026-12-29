RMSProp se train karo, aur batao ki ek shaant reference step ke baad har weight ka effective rate **kab** wapas aaya.

`grads` `(T, d)` hai: row $t$ (1 se) mein step $t$ ke gradients hain. Har weight squared gradients ka fade hota average $s_i$ rakhta hai, 0 se. Step $t$:

$$s_i = \text{keep} \cdot s_i + (1 - \text{keep}) \cdot g_{t,i}^2$$

$$r_{t,i} = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_{t,i} \cdot g_{t,i}$$

`eps` root ke baad judta hai.

`calm` 1 se `T - 1` tak ka ek step hai. Weight $i$ ka rate step $t$ par **up** hai agar

$$r_{t,i} \ge \text{share} \cdot r_{calm,i}$$

Weight $i$ ka **back step** `calm` ke baad wo pehla step hai jahan se `T` tak **har** step par rate up ho. `calm` ke baad saare steps par up raha ho to wo `calm + 1` hai. Step `T` par up na ho to back step `0` hai.

**`fading_rates(grads, start, lr, keep, eps, calm, share)` likho.** Final weights (1-D float array) aur back steps (1-D integer array) return karo, dono `d` lambai ke. Inputs ko mat badalna.
