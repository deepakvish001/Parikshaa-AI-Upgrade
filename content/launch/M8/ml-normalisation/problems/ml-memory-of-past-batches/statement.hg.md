Training mein layer har column ko saamne wale batch ke mean aur variance se level karti hai. Use ke waqt shayad **ek hi** row ho, yaani average lene ke liye batch hi nahi. Us din ke liye layer training ke dauraan ek **yaad** (memory) rakhti hai: `D` columns mein se har ek ke liye ek mean $M_j$ aur ek variance $V_j$.

Memory $M_j = 0$ aur $V_j = 1$ se shuru hoti hai. Har batch ke baad, diye hue kram mein, wo naye numbers ki taraf $m$ hissa badhti hai, aur baaki purana rehta hai:

$$M_j \leftarrow (1 - m) \cdot M_j + m \cdot \mu_j \qquad V_j \leftarrow (1 - m) \cdot V_j + m \cdot s^2_j$$

Yahan $\mu_j$ is $n$ rows wale batch mein column $j$ ka mean hai, aur $s^2_j$ uska **sample** variance:

$$s^2_j = \frac{1}{n - 1}\sum_{i} (x_{ij} - \mu_j)^2$$

Aakhri batch ke baad har poochhi hui row $q$ sirf memory se level hoti hai: $(q_j - M_j) / \sqrt{V_j + \epsilon}$.

Editor wala program bina error ke chalta hai, par haath se jaanchne par do ajeeb baatein mili. $m = 0.5$ par mean memory sahi hai, phir bhi variance memory chhoti nikalti hai. $m = 0.1$ par mean memory bhi galat hai: wo dheere chalne ki jagah har naye batch par kood jaati hai.

**`remember_and_use(batches, asked, m, eps)` theek karo.** `batches` arrays ki list hai, har ek ki shape `(n, D)`; `n` har batch mein alag ho sakta hai aur kam se kam 2 hai. `asked` ki shape `(Q, D)` hai. Mean memory `(D,)`, variance memory `(D,)` aur level ki hui rows `(Q, D)` return karo. Inputs ko mat badalna.
