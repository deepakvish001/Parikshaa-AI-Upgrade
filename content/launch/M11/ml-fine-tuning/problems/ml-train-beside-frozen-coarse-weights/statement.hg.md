QLoRA ka ek training step karo: layer ki matrix `W` har number ke 4 bits me mote taur par rakhi hai aur kabhi nahi badalti, aur sirf uske bagal ki do patli matrices `A` aur `B` train hoti hain.

**Rounding.** `W` ko row dar row ek lambi list ki tarah padho aur `block` numbers ke blocks me kaato. Block row ke ant ke paar ja sakta hai, aur aakhri chhota ho sakta hai. Block ka scale $s$ uski sabse badi absolute value hai. Block ka har number $w$, $s \cdot v$ se badal do, jahan $v$ table `levels` ki $w / s$ ke sabse paas wali entry hai. $10^{-9}$ se kam farak wali do doorian barabar hain: tab neeche wala level lo. Zeros wala block zero rehta hai.

**Layer.** Rounded matrix $\hat{W}$ aur rank $r$ ke saath input $x$ ka output hai

$$\hat{y} = \hat{W} x + \frac{\alpha}{r} B A x$$

Loss saare `k` examples **aur** saare `m` outputs par $(\hat{y} - y)^2$ ka mean hai.

**Ek step.** Abhi ke `A` aur `B` par loss ke gradients lo, dono kuch hilne se pehle. Phir $A \leftarrow A - \text{lr} \cdot \nabla_A$ aur $B \leftarrow B - \text{lr} \cdot \nabla_B$. $\hat{W}$ waisa hi rehta hai.

**`coarse_step(W, levels, block, A, B, alpha, X, Y, lr)` likho.** Shapes: `W` `(m, n)` hai, `levels` `(16,)` aur badhte order me, `A` `(r, n)`, `B` `(m, r)`, `X` `(k, n)` aur `Y` `(k, m)`, har row me ek example. **Return karo** sabse bada $|W - \hat{W}|$, step se pehle ka loss, uske baad ka loss, naya `A` aur naya `B`. Inputs ko mat badalna.
