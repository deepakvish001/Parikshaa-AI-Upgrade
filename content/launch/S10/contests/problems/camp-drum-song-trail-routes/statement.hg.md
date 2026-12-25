Ek jungle me `n` camps aur kuch one-way paths hain. Ek scout drum ki taal par chalti hai. Beats `k` tarah ke hain, unke naam pehle `k` small letters hain, aur har path kisi ek tarah ka hai. Har beat par scout ko apne camp se shuru hone wale usi tarah ke ek path par chalna **hi padta hai**.

Drum song bahut lamba hai, isliye wo ek niyam se diya gaya hai. Har letter ka ek tay chhota word hai. Kisi letter ka **level 0** song wo letter khud hai. **Level t** song uske word ke letters ke level `t - 1` songs ek ke baad ek likhkar banta hai. Camp ka song letter `a` ka level `K` song hai.

Jaise words `a → ab` aur `b → a` ho, to `a` ke level 0, 1, 2 aur 3 ke songs `a`, `ab`, `aba` aur `abaab` hain.

Scout camp `1` se shuru karti hai. `q` numbers `L` me se har ek ke liye wo song ki sirf **pehli L beats** par chalti hai.

**Har L ke liye L steps ke wo raaste gino jo camp `n` par khatam hote hain, modulo `999983`.** Do raaste alag hain agar kisi step par unka path alag ho. Same siron aur same tarah ke do paths alag paths hain.

Function `countRoutes(n, words, K, paths, lengths)` likho (Python aur C me: `count_routes`) jo har `L` ke liye ek ginti lautaye.
