Kai optimisers har weight ke liye squared gradient ka ek running average rakhte hain, aur bade model mein ye table khud model jitni badi hoti hai. Neeche ka section, jo is problem ke liye likha gaya hai, ek aisa optimiser batata hai jo bahut kam rakhta hai. Text padhkar use banao.

### Setup

$X$ ek parameter hai aur $G_t$ step $t = 1, 2, \ldots$ par uska gradient. $X$ ka shape `(n,)`, `(m, n)`, ya `(h, m, n)` hai, yaani $h$ alag matrices ka stack jinka learning rate ek hi hai. $\text{RMS}(A)$ matlab $A$ ki **saari** entries ke squares ke mean ka root. Neeche square, root aur division har entry par alag chalte hain.

### Method

**Memory.** Maano $S_t = G_t^2 + \epsilon_1$, jahan $\epsilon_1$ har entry mein judta hai. Decay step ke saath badalta hai:

$$\beta_t = 1 - t^{-0.8}$$

Matrix ke liye sirf do chhote vectors rakhe jaate hain, dono shuru mein 0: $R$ mein har row ka ek number aur $C$ mein har column ka ek.

$$R_t[i] = \beta_t \cdot R_{t-1}[i] + (1 - \beta_t) \cdot \sum_j S_t[i, j]$$

$$C_t[j] = \beta_t \cdot C_{t-1}[j] + (1 - \beta_t) \cdot \sum_i S_t[i, j]$$

Poori table tabhi dobara banti hai jab zaroorat ho:

$$V_t[i, j] = \frac{R_t[i] \cdot C_t[j]}{\sum_k R_t[k]}$$

Stack mein har matrix ka apna $R$ aur $C$ hai aur wo akeli banti hai. Shape `(n,)` wale parameter ko toda nahi jaata: $V_t = \beta_t \cdot V_{t-1} + (1 - \beta_t) \cdot S_t$, aur $V_0 = 0$.

**Clipping.** Raw update $U_t = G_t / \sqrt{V_t}$ hai. Poore parameter par uska RMS threshold $d$ se upar ho to use chhota kiya jaata hai, bada kabhi nahi:

$$\hat U_t = \frac{U_t}{\max(1,\ \text{RMS}(U_t) / d)}$$

**Relative step.** Learning rate step se pehle ke parameter ke size par chalta hai:

$$\alpha_t = \min\left(\text{cap},\ \frac{1}{\sqrt t}\right) \cdot \max(\epsilon_2,\ \text{RMS}(X_{t-1})), \qquad X_t = X_{t-1} - \alpha_t \cdot \hat U_t$$

Na momentum hai, na bias correction.

### Kya report hota hai

Har step ke liye $\alpha_t$ aur $\text{RMS}(U_t)$, yaani clipping se **pehle** ka RMS; aakhri step ke baad parameter.

**Teen functions likho.** `rebuild(R, C)` ko shapes `(..., m)` aur `(..., n)` ke arrays milte hain aur wo `(..., m, n)` shape ka $V$ return karta hai. `clipped(U, d)` $\hat U$ aur $\text{RMS}(U)$ return karta hai. `train(X, grads, cap, d, eps1, eps2)` ko shuru ka parameter aur `T` gradients milte hain, jo `(T,) + X.shape` shape ke array mein hain; wo `T` rates ka array, `T` RMS values ka array aur aakhri parameter return karta hai. Inputs ko mat badalna.
