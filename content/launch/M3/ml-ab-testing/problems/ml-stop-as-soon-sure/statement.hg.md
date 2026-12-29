Har trial ko pehle aise visitor par roko jahan log likelihood ratio bound paar kare.

Har visitor order karta hai (1) ya nahi (0); rate ya to purani $p$ hai ya nayi $q$. Har visitor ke baad **score**:

$$S = \log \frac{\text{chance of all answers so far, if the rate is } q}{\text{chance of all answers so far, if the rate is } p}$$

(natural log; visitors independent). Trial pehle aise visitor par khatam hoti hai jiske baad

- $S \ge \log\frac{1 - \beta}{\alpha}$: verdict `new`, ya
- $S \le \log\frac{\beta}{1 - \alpha}$: verdict `old`.

Baad ke visitors matter nahi karte. Dono na ho to verdict `open` aur trial aakhri visitor par khatam.

**`first_sure(orders, p, q, alpha, beta)` likho.** `orders` shape `(E, T)` ka integer array hai, har row ek trial; trial ke aakhri visitor ke baad row `-1`, se bhari hai. `p`, `q` shape `(E,)` ke float arrays; `alpha`, `beta` numbers.

**Lambai `E` ke teen arrays return karo:** verdict (`new` ke liye 1, `old` ke liye -1, `open` ke liye 0), use hue visitors ki ginti, aur tab ka score.
