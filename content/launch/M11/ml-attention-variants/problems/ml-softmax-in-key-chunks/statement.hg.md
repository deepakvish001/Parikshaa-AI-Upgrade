Exact softmax attention nikaalo jab keys aur values **chunks** me aati hain aur har chunk padhne ke baad phenk diya jaata hai.

`m` queries hain aur bahut saari keys, har ek ki ek value. Kuch keys ke baare me jo tum jaante ho wo `(m, e + 2)` shape ke ek float array, yaani **state**, me aana chahiye; `e` ek key ke values ki ginti hai. Usme kya rakhna hai tum tay karo. Ant me har query $q$ ko saari keys par bina scaling ka exact softmax chahiye:

$$Z = \sum_{s} \exp(q \cdot k_s), \qquad o = \frac{1}{Z} \sum_{s} \exp(q \cdot k_s) \, v_s$$

**Teen functions likho.**

- `summary(Q, K, V)` ek chunk ka state return karta hai. `Q` ki shape `(m, d)` hai, `K` ki `(c, d)`, `V` ki `(c, e)`. Chunk khaali bhi ho sakta hai: `c = 0`.
- `merge(a, b)` `a` aur `b` ke peeche ki saari keys ka state return karta hai. Dono me se koi bhi bina kisi key wala ho sakta hai.
- `finish(state)` `(m, e + 1)` shape ka array return karta hai: pehle $\log Z$ (natural logarithm), phir $o$ ke `e` numbers. Ye ek baar, saari keys ke liye, bulaya jaata hai; kam se kam ek key hai.

Dot product $q \cdot k_s$ `-20000` se `20000` tak kuch bhi ho sakta hai, isliye na $Z$ aur na uska koi ek term float me aana zaroori hai.

Functions ke aas paas ka program order tay karta hai. Wo states ka dher rakhta hai: har chunk ke baad tumhara summary upar rakhta hai, phir upar ke do states nikaalta hai, neeche wala `a` banta hai, aur unka merge wapas rakhta hai, jitni baar input kahe. Ant me jo bacha use isi tarah merge karta hai. Kisi state ki shape alag ho to wo message dekar ruk jaata hai.
