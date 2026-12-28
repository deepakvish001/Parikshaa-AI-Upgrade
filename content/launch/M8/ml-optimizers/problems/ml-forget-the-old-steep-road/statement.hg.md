Ek trainer har weight ke rate ko uske haal ke gradients ke size se divide karta hai. **Haal ke** shabd zaroori hai: thodi der bahut bade gradients aayen to rate girta hai, par sadak phir shaant ho to rate ko wapas aana chahiye. Is problem mein aakhri weights nikalne hain, aur ye ki har rate **kab** wapas aaya.

`grads` ki shape `(T, d)` hai: row $t$ (1 se ginti) mein step $t$ ke gradients hain, har column ek weight. Har weight apne squared gradients ka ek fading average $s_i$ rakhta hai, jo 0 se shuru hota hai. Step $t$ ye karta hai, isi order mein:

$$s_i = \text{keep} \cdot s_i + (1 - \text{keep}) \cdot g_{t,i}^2$$

$$r_{t,i} = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_{t,i} \cdot g_{t,i}$$

`eps` root ke baad judta hai.

Number `calm` ek step hai, 1 se `T - 1` tak. Us step ke rate $r_{calm,i}$ se hum tulna karte hain. Weight $i$ ka rate step $t$ par **up** hai agar

$$r_{t,i} \ge \text{share} \cdot r_{calm,i}$$

Weight $i$ ka **back step** `calm` ke baad ka wo pehla step hai jahan se `T` tak **har** step par rate up hai. Agar `calm` ke baad saare steps par up tha, to wo `calm + 1` hai. Agar step `T` par rate up nahi hai, to back step `0` hai.

**`fading_rates(grads, start, lr, keep, eps, calm, share)` likho.** Aakhri weights (1-D float array) aur back steps (1-D integer array) return karo, dono length `d` ke. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
