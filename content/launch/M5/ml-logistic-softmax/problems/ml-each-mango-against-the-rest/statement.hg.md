Ratnagiri ke ek packing shed mein `K` kism ke aam aate hain, number 1 se `K` tak. Ek worker ne `n` aamon ke `d` clues aur unki kism likhi. Belt par lagi machine sirf haan ya nahi bol sakti hai. Isliye wo **har** kism $k$ ke liye ek chhota haan/nahi model seekhti hai: ye aam kism $k$ ka hai, ya kisi aur kism ka?

Model $k$ ka apna base $b_k$ aur apne weights $w_{k1}, \dots, w_{kd}$ hain. Clues $x$ wale aam ke liye uska **score** aur haan ka chance ye hain

$$s_k(x) = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k(x) = \frac{1}{1 + e^{-s_k(x)}}$$

**Seekhna.** Saare bases aur weights 0 se shuru hote hain. Phir har model `steps` steps karta hai. Ek step mein wo saare `n` aam use karta hai, jahan aam $i$ kism $k$ ka ho to $y_{ik} = 1$ aur na ho to $y_{ik} = 0$:

$$b_k^{\text{new}} = b_k - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}), \quad w_{kj}^{\text{new}} = w_{kj} - \frac{r}{n} \sum_{i} (p_k(x_i) - y_{ik}) \, x_{ij}$$

jahan $x_{ij}$ aam $i$ ka clue $j$ hai, $r$ `rate` hai, aur ek step ke saare chances kuch bhi badalne se pehle nikaale jaate hain.

**Jawab dena.** `m` naye aamon mein se har ek ke liye **best score** lo, yaani uske $K$ scores mein sabse bada.

- Agar best score 0 se kam ho, to har model "nahi" bolta hai, aur jawab `0` hai: pata nahi.
- Warna jawab best score wali kism hai. Jo scores best se neeche hain par `0.000000001` se kam, wo uske barabar maane jaate hain, aur barabar walon mein **sabse chhota** kism number jeetta hai.

Aisa ho sakta hai ki kisi kism ka ek bhi aam likha na gaya ho. Us kism ka bhi apna model hota hai.

**`sort_mangoes(X, kind, K, steps, rate, X_new)` likho.** `X` ka shape `(n, d)` hai, `kind` ka shape `(n,)` aur usmein 1 se `K` tak ke poore numbers hain, aur `X_new` ka shape `(m, d)` hai. Length `m` ke do arrays return karo: jawab aur best scores. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
