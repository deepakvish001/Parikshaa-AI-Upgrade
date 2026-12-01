**Worked example 4** apne tests input se padhta hai, to tum apne grids bhi aazma sakte ho.

Kota ke ek hostel ki chhat par solar panels n rows aur m columns me lage hain. 0 ki reading ek fault hai. Panels har row aur har column me ek cable share karte hain, to ek fault apni poori row aur column band kar deta hai. Program unhe in place mark karta hai, flags row 0 aur column 0 me, aur faults aur band panels ki ginti print karta hai.

| chhat | grid | kya jaanchta hai |
|---|---|---|
| 1 | 3 × 4, andar 2 faults | andar ki cells se flags |
| 2 | 3 × 3, row 0 me ek 0 | `row0` zaroori hai |
| 3 | 3 × 3, column 0 me ek 0 | `col0` zaroori hai |
| 4 | 2 × 2, koi 0 nahi | kuch nahi badalta |
| 5 | 1 × 5, ek 0 | ek akeli row |
| 6 | 4 × 1, ek 0 | ek akela column |
| 7 | 3 × 3, `(0, 0)` par ek 0 | kona dono booleans set karta hai |

Chhat 1 me faults `(1, 1)` aur `(2, 3)` par hain. Rows 1 aur 2 band hoti hain, aur columns 1 aur 3 bhi: 10 panels. Jo version scan ke dauraan zeros likhta hai wo 11 deta hai, kyunki uske naye zeros phail jaate hain.

Chhat 2 me `(0, 1)` wala 0 sirf row 0 aur column 1 band karta hai: baaki rows `2 0 8` aur `7 0 9` print hoti hain. Chhat 7 me `(0, 0)` wala 0 `row0` aur `col0` dono set karta hai, aur andar ke `5 6` aur `8 9` chalu rehte hain.

> **Note:** Chhat 5 aur 6 me andar ki koi cell hai hi nahi. 1 se shuru hone wale loops kuch nahi karte, aur 2 booleans saara kaam karte hain.
