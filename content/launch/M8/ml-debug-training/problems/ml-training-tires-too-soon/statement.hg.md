Har **epoch** ke learning rate plan par chalne wale training loop mein **bug dhoondho**.

Epochs 0 se gine jaate hain. Plan hai `base`, `warm`, `every`, `gamma`. Epoch $E$ ke saare steps ek hi rate use karte hain:

- warm-up, jab $E < \text{warm}$: $\quad r_E = \text{base} \cdot \frac{E + 1}{\text{warm}}$
- baad mein, jab $E \ge \text{warm}$: $\quad r_E = \text{base} \cdot \text{gamma}^{q}$, jahan $q$, $\frac{E - \text{warm}}{\text{every}}$ ko neeche round karke hai.

`warm` = 0 ho to warm-up nahi. Class `Schedule` sahi hai aur waisi hi rehti hai: epoch 0 se shuru, `rate()` abhi ke epoch ka rate deta hai, aur `step()` agle epoch par le jaata hai.

**`train(X, y, w, size, epochs, sched)` ko** naya `Schedule` lekar har epoch $E$ mein:

- rows ko order mein lena hai, ek baar mein `size`; aakhri batch mein jo bacha;
- $m$ rows ke har batch (uska apna $m$) ke liye abhi ke $w$ par mean squared error ka gradient lena, is epoch ke rate se step karna aur rate note karna:

$$g = \frac{2}{m} \sum_{i} (x_i \cdot w - y_i) \, x_i \qquad w \leftarrow w - r_E \cdot g$$

Final `w` aur rates ki list return karo, har step ka ek, order mein. `X`, `y` ya `w` ko mat badalna.

**Log kya dekhte hain.** Saari rows ek batch mein hon to result thoda galat. Asli data par kuch epochs ke baad weights ruk jaate hain, achhe weights se door, aur zyada epochs se kuch nahi badalta. `warm` 0 aur `gamma` 1 par sab sahi.

**Dhoondho kya galat hai aur `train` theek karo.**
