Us code mein **galtiyan dhoondho** jo batch normalisation ke running statistics rakhta hai.

`D` columns mein har ek ki memory mean $M_j = 0$ aur variance $V_j = 1$ se shuru hoti hai. Har batch ke baad, order mein, wo naye numbers ki taraf $m$ hissa chalti hai:

$$M_j \leftarrow (1 - m) \cdot M_j + m \cdot \mu_j \qquad V_j \leftarrow (1 - m) \cdot V_j + m \cdot s^2_j$$

$\mu_j$, $n$ rows wale is batch mein column $j$ ka mean hai, aur $s^2_j$ uska **sample** variance:

$$s^2_j = \frac{1}{n - 1}\sum_{i} (x_{ij} - \mu_j)^2$$

Aakhri batch ke baad har maangi row $q$ sirf memory se normalise hoti hai: $(q_j - M_j) / \sqrt{V_j + \epsilon}$.

Program bina error chalta hai, lekin haath se jaanch mein mila: $m = 0.5$ par mean memory sahi hai, variance memory chhoti aati hai. $m = 0.1$ par mean memory bhi galat: wo dheere chalne ki jagah har naye batch par uchhal jaati hai.

**`remember_and_use(batches, asked, m, eps)` theek karo.** `batches` `(n, D)` arrays ki list hai; $n$ alag ho sakta hai aur kam se kam 2 hai. `asked` `(Q, D)` hai. Mean memory `(D,)`, variance memory `(D,)` aur normalised rows `(Q, D)` return karo. Inputs ko mat badalna.
