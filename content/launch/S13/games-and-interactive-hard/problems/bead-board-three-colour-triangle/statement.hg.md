Ek khilaune wale ke paas ek square board hai jisme beads ki `n` rows aur `n` columns hain. Har bead red (`R`), green (`G`) ya blue (`B`) hai. Board ek kapde se dhaka hai. Kinare ke baare me tum sirf itna jaante ho:

- Pehli row me sirf red aur green beads hain. Uska pehla bead red hai aur aakhri bead green.
- Pehle column me sirf red aur blue beads hain.
- Aakhri column me sirf green aur blue beads hain.
- Aakhri row me sirf blue beads hain.

Dhaage paas wale beads ko jodte hain. Chaar beads lo jo ek chhota square banate hain, jiska upar left bead `(r, c)` hai: row `r`, column `c`. `(r, c)` se `(r+1, c+1)` tak ka dhaaga is square ko do chhote triangles me kaatta hai:

- Triangle `1` ke beads `(r, c)`, `(r, c+1)` aur `(r+1, c+1)` hain.
- Triangle `2` ke beads `(r, c)`, `(r+1, c)` aur `(r+1, c+1)` hain.

**Aisa chhota triangle dhoondho jiske teen beads ke teen alag rang hon. Tum `3n + 10` se zyada beads nahi dekh sakte.** Aisa triangle hamesha hota hai. Kai hon to koi bhi sahi hai.

Function `findTriangle(n)` likho (Python aur C me: `find_triangle`) jo `r`, `c` aur triangle `1` ya `2` lautaye. Iske andar `ask(r, c)` call karo, jo starter me diya hai:

- `1 ≤ r, c ≤ n`. Ye ek bead ke upar se kapda uthata hai aur uska rang lautata hai, character `R`, `G` ya `B`. Jo bead do baar poochho wo do baar gina jaata hai.
- `3n + 10` se zyada baar call karne par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me board hai. Tumhare function ko use nahi padhna hai.
