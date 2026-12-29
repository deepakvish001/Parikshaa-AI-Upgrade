**`fit_counts(X, W, b, U, c, top, power, rate, steps)` theek karo** (ya naye sire se likho). Ye aise chhote vectors fit karta hai jinke products counts $X_{ij}$ ke **logs** ke peeche chalein: ingredient $i$ cooking word $j$ ke saath kitna jata hai, $R$ rows aur $C$ columns ki table.

`W` ki row $w_i$ aur number $b_i$ ingredient $i$ ke hain. `U` ki row $u_j$ aur number $c_j$ cooking word $j$ ke. Vectors me $d$ numbers hain. Loss hai

$$J = \sum_{X_{ij} > 0} f(X_{ij}) \left( w_i \cdot u_j + b_i + c_j - \ln X_{ij} \right)^2$$

$X_{ij} = 0$ wale cells bilkul hissa nahi lete. `top` ko $M$ aur `power` ko $\alpha$ maan kar weight hai

$$f(x) = \left( \frac{x}{M} \right)^{\alpha} \text{ when } x < M, \qquad f(x) = 1 \text{ when } x \ge M$$

**Har step** `W`, `b`, `U` aur `c` ke liye $J$ ka exact gradient $g$ use karta hai (square se aane wale 2 samet), chaaron step se **pehle** ki values se. Unme har ek number $z$ ki apni history $h$ hai, jo 1 se shuru hoti hai. Step me pehle history badhti hai, phir number chalta hai:

$$h \leftarrow h + g^2 \qquad z \leftarrow z - \text{rate} \cdot \frac{g}{\sqrt{h}}$$

Starter bina error ke chalta hai, par teen shikayatein hain:

- bahut aam pairs, `top` se kahin upar, poore fit par raaj karte hain;
- pehla step hi `U` aur `c` thoda galat deta hai, jabki koi count `top` se upar na ho to `W` aur `b` sahi hain;
- doosre step se numbers har step me zarurat se zyada door jaate hain.

Ye `steps + 1` losses ki list (pehle step se pehle aur har step ke baad) aur aakhri `W`, `b`, `U`, `c` return karta hai. Inputs ko mat badalna.
