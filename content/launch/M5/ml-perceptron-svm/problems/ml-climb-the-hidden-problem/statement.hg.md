Bina bias wali linear SVM ko dual coordinate ascent se train karo, aur batao ki best se abhi kitni door hai.

Row $x$ ka label $y$ hai: leak `1`, theek pipe `-1`. Har row ki price $C_i$ leak row ke liye `cap_leak` aur baaki ke liye `cap_sound` hai. Hume **chhota** chahiye

$$P(w) = \frac{1}{2}\,\|w\|^2 + \sum_{i=1}^{n} C_i \max(0,\ 1 - y_i\,(w \cdot x_i))$$

Doosre (dual) problem mein har row ka ek $a_i$ hai, $0 \le a_i \le C_i$, aur **bada** chahiye

$$D(a) = \sum_{i=1}^{n} a_i - \frac{1}{2}\,\|w(a)\|^2 \quad \text{with} \quad w(a) = \sum_{i=1}^{n} a_i\, y_i\, x_i$$

$D(a)$ kabhi $P(w)$ se upar nahi hota, isliye unki doori batati hai ki kitna aur jeeta ja sakta hai.

Saare $a_i$ 0 se shuru. `K` **sweeps** karo. Sweep har row par ek baar jaata hai aur sirf $a_i$ ko 0 se $C_i$ ki us value par le jaata hai jo **baaki sab ko waisa rakhkar $D$ ko sabse bada** banaye; agli row ko ye badlaav turant dikhta hai. Sweeps 1, 3, 5, … pehli se aakhri; sweeps 2, 4, 6, … aakhri se pehli.

Har sweep ke baad $w = w(a)$ lo aur $P(w)$, $D(a)$ aur **gap** batao: ab tak bataya sabse chhota $P$ (is sweep ka bhi) minus is sweep ka $D$.

**`climb(X, y, cap_leak, cap_sound, K)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`. Har sweep ke $P$, $D$ aur gap wala **`(K, 3)` shape ka array aur aakhri $w$ return karo**. Koi row saari zero ho sakti hai: tab $D$ $a_i = C_i$ par sabse bada hota hai. Inputs mat badalna.
