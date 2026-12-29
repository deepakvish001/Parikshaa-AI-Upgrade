**`n` × `n` ke beads board par teen alag rang wala ek chhota triangle dhoondho, `3n + 10` se zyada beads dekhe bina.** Har bead red (`R`), green (`G`) ya blue (`B`) hai, aur chhupa hua hai. Kinare ke baare me pata hai:

- Pehli row: sirf red aur green. Shuru red se, khatam green par.
- Pehla column: sirf red aur blue.
- Aakhri column: sirf green aur blue.
- Aakhri row: sirf blue.

`(r, c)` (row, column) se `(r+1, c+1)` tak ka dhaaga har chhote square ko do triangles me kaatta hai:

- Triangle `1`: `(r, c)`, `(r, c+1)`, `(r+1, c+1)`.
- Triangle `2`: `(r, c)`, `(r+1, c)`, `(r+1, c+1)`.

Aisa triangle hamesha hota hai. Koi bhi ek sahi hai.

`findTriangle(n)` likho (Python aur C me: `find_triangle`) jo `r`, `c` aur `1` ya `2` lautaye. Starter ka `ask(r, c)` call karo:

- `1 ≤ r, c ≤ n`. Ye bead ka rang `R`, `G` ya `B` lautata hai. Ek bead do baar poochho to do baar gina jaata hai.
- `3n + 10` se zyada calls par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me board hai. Tumhare function ko use nahi padhna hai.
