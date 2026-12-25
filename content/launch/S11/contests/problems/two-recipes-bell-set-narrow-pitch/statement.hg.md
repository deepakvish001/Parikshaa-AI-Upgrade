Ek ghanti banane wale ko mandir ke liye `n` ghantiyon ka set dhaalna hai. Har ghanti ke do recipes hain. Recipe `1` se ghanti `i` ka pitch `x[i]` hota hai, aur recipe `2` se `y[i]`. Har ghanti ke liye theek ek recipe chuni jati hai.

Kuch choices aapas me takraati hain, kyunki moulds aur metal share hote hain. `m` niyam hain. Niyam `i s j t` kehta hai: ghanti `i` ke liye recipe `s` aur ghanti `j` ke liye recipe `t` **saath me** use nahi kar sakte. Ek niyam me same ghanti do baar aa sakti hai. `i = j` aur `s = t` ho to wo recipe bilkul band hai.

Set ka **spread** uska sabse uncha pitch minus sabse neecha pitch hai.

**Aisa set jo koi niyam na tode, uska sabse chhota spread nikalo.** Agar recipes ka koi bhi chunav saare niyam poore na kare, to jawab `-1` hai.

Function `narrowestSet(x, y, rules)` likho (Python aur C me: `narrowest_set`) jo ye number lautaye.
