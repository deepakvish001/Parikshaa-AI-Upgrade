Ek food app do kitchens ko ek saath kai metrics par compare karti hai: pakane ke minutes, packing ke minutes, rating waghera. Kitchen A ne `n1` orders bheje aur kitchen B ne `n2`. Ek row ek order hai, ek column ek metric. Dono kitchens ke orders ki ginti alag ho sakti hai, aur ek kitchen doosri se bahut zyada uneven ho sakti hai, isliye **har kitchen apna failaav alag rakhti hai**.

Ek metric ke liye $\bar{a}$, $\bar{b}$ do means hain aur $s_a^2$, $s_b^2$ sample variances: mean se doori ke squares ka jod, $n - 1$ se divide. Har mean ka squared error hai

$$e_a = \frac{s_a^2}{n_1} \qquad e_b = \frac{s_b^2}{n_2}$$

Farq, apne hi error ke kadmon mein gina hua, hai

$$t = \frac{\bar{a} - \bar{b}}{\sqrt{e_a + e_b}}$$

`t` ko padhne ke liye ye bhi pata hona chahiye ki andaza kiye hue error par kitna bharosa karein. Ye **degrees of freedom** batate hain: jitne zyada, andaza utna pakka.

$$df = \frac{(e_a + e_b)^2}{\frac{e_a^2}{n_1 - 1} + \frac{e_b^2}{n_2 - 1}}$$

**`gap_per_metric(a, b)` likho.** `a` ka shape `(n1, k)` hai aur `b` ka `(n2, k)`. Length `k` ke do arrays return karo: saare `t` aur saare `df`. Agar kisi column mein `a` ki saari values aapas mein barabar hain **aur** `b` ki bhi saari values aapas mein barabar hain, to naapne ko koi failaav nahi: uske `t` aur `df` dono `0` hain, chahe dono means alag hon. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
