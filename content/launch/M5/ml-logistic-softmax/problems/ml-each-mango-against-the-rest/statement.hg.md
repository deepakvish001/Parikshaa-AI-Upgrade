Aamon ko 1 se `K` tak numbered `K` kinds mein baanto, **har** kind $k$ ke liye ek yes/no logistic model se: ye kind $k$ hai ya koi aur?

Model $k$ ka apna base $b_k$ aur weights $w_{k1}, \dots, w_{kd}$ hain. Clues $x$ wale aam ke liye:

$$s_k(x) = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k(x) = \frac{1}{1 + e^{-s_k(x)}}$$

**Seekhna.** Saare bases aur weights 0 se shuru. Har model `steps` steps karta hai, har step mein saare `n` aam, jahan aam $i$ kind $k$ ka ho to $y_{ik} = 1$, warna $y_{ik} = 0$:

$$b_k^{\text{new}} = b_k - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}), \quad w_{kj}^{\text{new}} = w_{kj} - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}) \, x_{ij}$$

jahan $x_{ij}$ aam $i$ ka clue $j$ hai, $r$ `rate` hai, aur ek step ke saare chances kuch badalne se pehle nikalte hain.

**Jawab dena.** `m` naye aamon mein se har ek ka **best score** lo, yaani uske $K$ scores mein sabse bada.

- Wo 0 se neeche ho to har model na kehta hai, jawab `0`: unknown.
- Warna best score wali kind jawab hai. Best se `0.000000001` se kam neeche wale scores uske barabar maane jaate hain, tab **sabse chhota** kind number jeetta hai.

Kisi kind ka koi noted aam na ho, tab bhi uska model hota hai.

**`sort_mangoes(X, kind, K, steps, rate, X_new)` likho.** `X` ka shape `(n, d)`, `kind` ka `(n,)` hai jisme 1 se `K` tak poore numbers, aur `X_new` ka `(m, d)`. `m` lambai ke **do arrays return karo**: jawab aur best scores. Inputs mat badalna.
