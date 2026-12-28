Ek housing society har shaam jaanna chahti hai ki kal ke liye kitna paani pump karna hai. Ek lab purane dino par chhota model train karti hai, aur learning rate ek plan ke hisaab se chalta hai. Ek junior engineer ne training likhi hai, aur aap use review kar rahe ho.

Epochs 0 se gine jaate hain. **Plan** mein chaar numbers hain: `base`, `warm`, `every` aur `gamma`. Epoch $E$ ke saare steps ek hi rate use karte hain:

- warm-up mein, jab $E < \text{warm}$: $\quad r_E = \text{base} \cdot \frac{E + 1}{\text{warm}}$
- baad mein, jab $E \ge \text{warm}$: $\quad r_E = \text{base} \cdot \text{gamma}^{q}$, jahan $q$ matlab $\frac{E - \text{warm}}{\text{every}}$ ko neeche round karna.

`warm` = 0 ho to warm-up nahi hota. Class `Schedule` sahi hai aur waise hi rahegi: wo epoch 0 se shuru hoti hai, `rate()` us epoch ka rate batata hai jahan wo khadi hai, aur `step()` use agle epoch par le jaata hai.

`train(X, y, w, size, epochs, sched)` ko ye **karna chahiye**. `sched` ek nayi `Schedule` hai. Har epoch $E$ mein:

- Dino par diye hue kram mein chalo, ek baar mein `size` din; aakhri batch mein jo bacha wo hota hai.
- $m$ dino ke har batch ke liye (uska apna $m$) abhi ke $w$ par mean squared error ka gradient lo, is epoch ke rate se step lo, aur use kiya hua rate likho:

$$g = \frac{2}{m} \sum_{i} (x_i \cdot w - y_i) \, x_i \qquad w \leftarrow w - r_E \cdot g$$

Aakhri `w` aur rates ki list return karo, har step ka ek rate, kram mein. `X`, `y` aur `w` ko mat badalna.

**Logon ko kya dikhta hai.** Chhote toy set par, jahan saare din ek batch mein aa jaate hain, result bas thoda sa galat hai. Asli data par training shuru hote hi khatam si ho jaati hai: kuch epochs ke baad weights ruk jaate hain, achhe weights se door, aur epochs double karne se kuch nahi badalta. Jab `warm` 0 aur `gamma` 1 ho, sab sahi hai.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.**
