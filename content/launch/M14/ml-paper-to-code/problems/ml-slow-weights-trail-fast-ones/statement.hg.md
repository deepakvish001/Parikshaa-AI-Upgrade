Neeche is problem ke liye likha gaya ek method section hai. **Usse optimiser banao, aur wo number bhi jo batata hai ki wo kitni tezi se converge karta hai.**

### Setup

Data mein $n$ rows $x_i$ hain, har ek mein $m$ features, aur targets $y_i$. Steps ki ginti $t = 0$ se hai. Step $t$ mein $b$ rows ka batch lagta hai: $j = 0, 1, \dots, b - 1$ ke liye row number $(t b + j) \bmod n$. Isliye batch ant ke paar jaakar row 0 se aage chal sakta hai. $q$ rows ka loss hai

$$\frac{1}{2q} \sum (x_i \cdot w - y_i)^2$$

### Method

Weights ki do copies hain: tez wali $\theta$ aur dheemi wali $\phi$. Dono $w_0$ se shuru hoti hain, aur momentum $v$ 0 se.

**Tez step.** $g$ batch loss ka $\theta$ par gradient hai:

$$v \leftarrow \beta v + g, \quad \theta \leftarrow \theta - \eta v$$

**Sync.** Har $k$ tez steps ke baad pehle dheeme weights raaste ka $a$ hissa chalte hain, phir tez weights wahin se dobara shuru hote hain:

$$\phi \leftarrow \phi + a (\theta - \phi), \quad \theta \leftarrow \phi$$

**Sync par momentum.** Teen versions hain:

- `keep`: $v$ waise hi rehta hai.
- `reset`: $v$ 0 ho jaata hai.
- `blend`: $v \leftarrow a v + (1 - a) u$, jahan $u$ pichhle sync ke theek baad wala momentum hai (pehle sync se pehle 0).

Training $T$ tez steps chalti hai. $T$ agar $k$ ka multiple nahi hai, to aakhri kuch tez steps ke baad sync nahi hota.

### Kya report hota hai

**Training.** Har sync ke theek baad saari $n$ rows par $\phi$ ka loss, aur ant mein $\phi$, $\theta$ aur $v$.

**Rate.** Ek weight wala loss $f(w) = \frac{1}{2} h w^2$ lo, jiski curvature $h$ hai aur exact gradient $h w$. Sync ke theek baad poori state bas jodi $(\phi, v)$ hai. Ek cycle, yaani $k$ tez steps aur sync, is jodi ko ek fixed $2 \times 2$ matrix se agli jodi mein badalta hai. Rate us matrix ke eigenvalues ki sabse badi absolute value hai; complex eigenvalue ho to uska modulus. 1 se kam ho to method converge karta hai.

**Do functions likho:**

- `train(X, y, w0, lr, beta, k, a, mode, b, T)`: losses ka array, $\phi$, $\theta$ aur $v$ return karo. Yahan `lr` hi $\eta$ hai.
- `cycle_rate(h, lr, beta, k, a, mode)`: `h` curvatures ka 1-D array hai. Har ek ka rate return karo.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
