Asteroid defence centre me ek radar panel hai: chhote radar cells ka grid, `h` rows aur `w` columns ka. Har cell ko **on** kiya ja sakta hai ya **off** chhoda ja sakta hai. Row `r` aur column `c` wale cell ki value `v[r][c]` hai, jo use on karne par milti hai. Value negative bhi ho sakti hai.

On cells ek doosre par asar daalte hain:

- Do on cells jinki **ek side saanjhi hai** ek doosre ko disturb karte hain: har aise pair par `P` points kat-te hain.
- Do on cells jo **sirf ek corner par chhoote hain** ek doosre ki madad karte hain: har aise pair par `Q` points milte hain.

Score hai on cells ki values ka sum, minus nuksaan, plus faayda. Har pair ek hi baar gina jaata hai.

**Sabse bada possible score nikaalo.** Tum saare cells off bhi chhod sakte ho, jiska score `0` hai.

Function `bestScore(h, w, P, Q, v)` likho (Python aur C me: `best_score`) jo ye score lautaye.
