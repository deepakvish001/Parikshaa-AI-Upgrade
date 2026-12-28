Ek help desk ek badi layer ko ek chhoti machine par tune karna chahta hai. Isliye layer ki matrix `W` mota mota store hoti hai, har number 4 bits mein, aur phir kabhi nahi badalti. Uske bagal mein sirf do patli matrices `A` aur `B` train hoti hain.

**Rounding.** `W` ko row ke baad row ek lambi list ki tarah padho aur `block` numbers ke blocks mein kaato. Block ek row ke ant se aage ja sakta hai, aur aakhri block chhota ho sakta hai. Block ka scale $s$ uski sabse badi absolute value hai. Block ke har number $w$ ki jagah $s \cdot v$ aata hai, jahan $v$ table `levels` ki wo entry hai jo $w / s$ ke sabse paas hai. Do distances mein $10^{-9}$ se kam farq ho to unhe barabar maano: tab neeche wala level lo. Zeros ka block zero hi rehta hai.

**Layer.** Gol ki hui matrix $\hat{W}$ aur rank $r$ ke saath input $x$ ka output ye hai:

$$\hat{y} = \hat{W} x + \frac{\alpha}{r} B A x$$

Loss saare `k` examples **aur** saare `m` outputs par $(\hat{y} - y)^2$ ka mean hai.

**Ek step.** Loss ke gradients abhi ke `A` aur `B` par lo, dono kuch bhi hilne se pehle. Phir $A \leftarrow A - \text{lr} \cdot \nabla_A$ aur $B \leftarrow B - \text{lr} \cdot \nabla_B$. $\hat{W}$ jaisi hai waisi rehti hai.

**`coarse_step(W, levels, block, A, B, alpha, X, Y, lr)` likho.** Shapes: `W` `(m, n)` hai, `levels` `(16,)` hai aur badhte kram mein, `A` `(r, n)` hai, `B` `(m, r)`, `X` `(k, n)` aur `Y` `(k, m)`, ek example ek row mein. Sabse bada $|W - \hat{W}|$, step se pehle ka loss, step ke baad ka loss, naya `A` aur naya `B` return karo. Inputs ko mat badalna.
