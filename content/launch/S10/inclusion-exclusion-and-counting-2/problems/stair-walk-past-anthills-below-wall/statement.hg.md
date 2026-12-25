Zameen ke ek plot par corner points `(x, y)` mark hain. Ek surveyor gate `(0, 0)` se kuen `(n, m)` tak chalta hai. Har kadam ya to **east** (`x` 1 badhta hai) ya **north** (`y` 1 badhta hai).

Plot ke diagonal par ek deewar hai. Surveyor use chhoo sakta hai par paar nahi kar sakta: **walk ke har point par `y ≤ x`.** Kuch points par `k` cheentiyon ke teele bhi hain, aur walk **unme se kisi se hokar nahi ja sakti**.

**Alag alag walks gino,** modulo `1000000007`.

Function `countWalks(n, m, hills)` likho (Python aur C me: `count_walks`) jo ye ginti lautaye.
