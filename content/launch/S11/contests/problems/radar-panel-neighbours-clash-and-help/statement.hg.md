Ek panel `h` rows aur `w` columns ke cells ka grid hai. Har cell **on** kiya jaata hai ya **off** chhoda jaata hai. Row `r`, column `c` wale cell ki value `v[r][c]` hai (negative bhi ho sakti hai), jo use on karne par milti hai.

- Do on cells jinki **ek side saanjhi hai**: har aise pair par `P` points kat-te hain.
- Do on cells jo **sirf ek corner par chhoote hain**: har aise pair par `Q` points milte hain.

Score hai on cells ki values ka sum, minus nuksaan, plus faayda. Har pair ek hi baar gina jaata hai.

**Sabse bada possible score nikaalo.** Saare cells off bhi chhod sakte ho, jiska score `0` hai.

Function `bestScore(h, w, P, Q, v)` likho (Python aur C me: `best_score`) jo ye score lautaye.
