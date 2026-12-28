Ek recipe site ginti hai ki ingredient $i$ cooking word $j$ ke saath kitna aata hai: ye $X_{ij}$ hai, $R$ rows aur $C$ columns ki table. Use chhote vectors chahiye jinke products in counts ke **log** ke barabar chalein.

`W` ki row $w_i$ aur number $b_i$ ingredient $i$ ke hain. `U` ki row $u_j$ aur number $c_j$ cooking word $j$ ke hain. Vectors mein $d$ numbers hain. Loss ye hai:

$$J = \sum_{X_{ij} > 0} f(X_{ij}) \left( w_i \cdot u_j + b_i + c_j - \ln X_{ij} \right)^2$$

Jin cells mein $X_{ij} = 0$ hai wo bilkul hissa nahi lete. Weight, jahan $M$ `top` hai aur $\alpha$ `power` hai:

$$f(x) = \left( \frac{x}{M} \right)^{\alpha} \text{ when } x < M, \qquad f(x) = 1 \text{ when } x \ge M$$

**Har step** `W`, `b`, `U` aur `c` ke liye $J$ ka exact gradient $g$ leta hai (square se aane wale 2 ke saath), chaaron step se **pehle** ki values se. Inke har ek number $z$ ki apni history $h$ hai, jo 1 se shuru hoti hai. Step mein pehle history badhti hai, phir number hilta hai:

$$h \leftarrow h + g^2 \qquad z \leftarrow z - \text{rate} \cdot \frac{g}{\sqrt{h}}$$

Starter mein ek saathi ka program hai. Wo bina error ke chalta hai, par site ki teen shikayatein hain:

- bahut aam jodiyan, jo `top` se kaafi upar hain, poore fit par raaj karti hain;
- pehle hi step mein `U` aur `c` thode galat aate hain, jabki `W` aur `b` sahi hain jab koi count `top` se upar na ho;
- doosre step se numbers har step mein jitna chahiye usse zyada door hilte hain.

**`fit_counts(X, W, b, U, c, top, power, rate, steps)` ko theek karo** (ya naya likho). Ye `steps + 1` losses ki list (pehle step se pehle aur har step ke baad) aur aakhri `W`, `b`, `U`, `c` return karta hai. Inputs ko mat badalna.
