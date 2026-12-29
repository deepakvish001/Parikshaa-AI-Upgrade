`n` ghantiyan hain aur har ek ke do recipes. Recipe `1` se ghanti `i` ka pitch `x[i]` hota hai, recipe `2` se `y[i]`. Har ghanti ke liye theek ek recipe chuni jaati hai.

`m` niyam hain. Niyam `i s j t` kehta hai: ghanti `i` ki recipe `s` aur ghanti `j` ki recipe `t` **saath me** use nahi ho sakti. Ek niyam me same ghanti do baar aa sakti hai; `i = j` aur `s = t` ho to wo recipe bilkul band hai.

Set ka **spread** uska sabse uncha pitch minus sabse neecha pitch hai.

**Aisa set jo koi niyam na tode, uska sabse chhota spread nikalo.** Agar recipes ka koi bhi chunav saare niyam poore na kare, to jawab `-1` hai.

Function `narrowestSet(x, y, rules)` likho (Python aur C me: `narrowest_set`) jo ye number lautaye.
