Ek drip network me `n` junctions hain jo `n - 1` pipes se jude hain, isliye kisi bhi do junctions ke beech theek ek raasta hai. Har pipe usme se guzarne wale paani ka **pressure `w` se badalti hai**: lambi pipe pressure ghatati hai (`w < 0`), booster pump thoda jodta hai (`w > 0`). Badlaav dono dishaon me ek jaisa hai.

Ek mobile pump junction `a` par `s` pressure ke saath paani chhodta hai. Paani pipe dar pipe junction `b` tak jaata hai. Delivery tabhi **chalti** hai jab raaste ki kisi bhi pipe ke baad pressure **0 se neeche na jaaye**. Theek 0 pressure chalega.

**Wo ordered pairs `(a, b)` gino jinme `a ≠ b` hai aur delivery chalti hai.** `(a, b)` aur `(b, a)` alag alag gine jaate hain.

Function `count_pairs(n, s, u, v, w)` (C++, Java aur JavaScript me: `countPairs`) likho. Pipe `i` junctions `u[i]` aur `v[i]` ko jodti hai aur pressure ko `w[i]` se badalti hai.
