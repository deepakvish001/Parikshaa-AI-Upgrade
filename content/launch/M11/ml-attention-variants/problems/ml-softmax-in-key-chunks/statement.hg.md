`m` queries hain aur bahut saari keys, har key ke saath ek value. Keys **chunks** mein aati hain, aur padhne ke baad chunk phenk diya jaata hai. Kuch keys ke baare mein jo bhi yaad rakhna hai wo `(m, e + 2)` shape ke ek float array mein aana chahiye, yahi **state** hai; `e` ek key ki values ki ginti hai. Usme kya rakhna hai, ye tum tay karo.

Ant mein har query $q$ ko saari keys par exact softmax chahiye, bina kisi scaling ke:

$$Z = \sum_{s} \exp(q \cdot k_s), \qquad o = \frac{1}{Z} \sum_{s} \exp(q \cdot k_s) \, v_s$$

**Teen functions likho.**

- `summary(Q, K, V)` ek chunk ki state return karta hai. `Q` ka shape `(m, d)` hai, `K` ka `(c, d)`, `V` ka `(c, e)`. Chunk khaali ho sakta hai: `c = 0`.
- `merge(a, b)` un saari keys ki state return karta hai jo `a` aur `b` ke peeche hain. Dono mein se koi bhi aisi ho sakti hai jiske peeche ek bhi key nahi.
- `finish(state)` `(m, e + 1)` shape ka array return karta hai: pehle $\log Z$ (natural logarithm), phir $o$ ke `e` numbers. Ye ek hi baar chalta hai, saari keys ke liye; kam se kam ek key hoti hai.

Dot product $q \cdot k_s$ `-20000` se `20000` tak kuch bhi ho sakta hai, isliye na $Z$ ka float mein aana zaroori hai, na uski ek bhi term ka.

Kram functions ke aas paas ka program tay karta hai. Wo states ka ek dher rakhta hai: har chunk ke baad tumhari summary upar rakhta hai, phir upar ki do states uthata hai, neeche wali `a` hoti hai, aur unka merge wapas rakhta hai, utni baar jitna input kahe. Ant mein jo bacha hai use bhi isi tarah merge karta hai. State ka shape alag ho to wo message dekar ruk jaata hai.
