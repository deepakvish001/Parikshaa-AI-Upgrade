Aksar ye maayne nahi rakhta ki shabd kahan hai, bas ye ki wo dekhne wale shabd se kitna door hai. Isliye har attention head har doori ki range ke liye ek chhota number, yaani **bias**, seekhta hai aur use apne scores mein jodta hai. Ek range ko **box** kehte hain. Paas ki har doori ka apna box hai; door wali dooriyan chaude boxes baantti hain.

Dekhne wale shabd (query) ki seat `q` hai, aur jise wo dekhta hai (key) uski seat `k`. Doori `r = |k - q|` hai. Har taraf `c` boxes hain, jinka number in poore numbers wale niyamon se milta hai:

- agar `r < e`, to box khud `r` hai;
- box `e + j`, jahan `j = 0, 1, 2, ...`, `e * g^j` se `e * g^(j+1) - 1` tak ki dooriyan rakhta hai;
- aakhri box, `c - 1`, usse bhi door ki har doori le leta hai.

Usi seat par ya **peeche** wali key (`k ≤ q`) yahi box number `b` leti hai. **Aage** wali key (`k > q`) `c + b` leti hai. Yaani boxes 0 se `2c - 1` tak hain.

Boxes ki table ko `R` kaho. Head `h` apne score mein bias jodta hai aur phir keys par softmax leta hai (exponentials, apne jod se divide kiye hue):

$$W_{h,i,j} = \frac{\exp(S_{h,i,j} + B_{h,\,R_{i,j}})}{\sum_{u=1}^{m} \exp(S_{h,i,u} + B_{h,\,R_{i,u}})}$$

**`boxed_weights(S, qpos, kpos, B, e, g)` likho.** `S` ka shape `(H, n, m)` hai: `H` heads, `n` queries, `m` keys. `qpos`, shape `(n,)`, aur `kpos`, shape `(m,)`, int64 seats hain, kisi bhi kram mein. `B` ka shape `(H, 2c)` hai. `S` aur `B` float64 hain; `e` aur `g` poore numbers hain. int64 table `R`, shape `(n, m)`, aur weights `W`, shape `(H, n, m)`, return karo. Jo doori theek box ke kinaare par ho, wo sahi box mein hi jaani chahiye. Scores 1000 tak bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
