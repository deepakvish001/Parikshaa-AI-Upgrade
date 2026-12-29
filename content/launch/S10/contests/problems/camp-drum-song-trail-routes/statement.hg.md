Directed graph me wo raaste gino jinka har step ek bahut lambi string ke agle letter wale path se jaata hai.

- `n` camps aur one-way paths hain. Beats `k` tarah ke hain, naam pehle `k` small letters, aur har path kisi ek tarah ka hai. Har beat par scout ko apne camp se usi tarah ke ek path par chalna **hi padta hai**.
- Har letter ka ek tay word hai. Letter ka **level 0** song wo letter khud hai. **Level t** song uske word ke letters ke level `t - 1` songs ek ke baad ek likhkar banta hai.
- String (song) `a` ka level `K` song hai.

`a → ab` aur `b → a` ho, to `a` ke level 0, 1, 2 aur 3 ke songs `a`, `ab`, `aba`, `abaab` hain.

Scout camp `1` se shuru karti hai. `q` numbers `L` me se har ek ke liye wo sirf **pehli L beats** par chalti hai. **Har L ke liye L steps ke wo raaste gino jo camp `n` par khatam hote hain, modulo `999983`.** Raaste alag hain agar kisi step par path alag ho; same siron aur same tarah ke do paths alag paths hain.

Function `countRoutes(n, words, K, paths, lengths)` likho (Python aur C me: `count_routes`) jo har `L` ke liye ek ginti lautaye.
