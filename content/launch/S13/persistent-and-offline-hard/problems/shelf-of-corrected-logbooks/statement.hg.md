Ek purane well ki depth log `n` pages ki ek book hai, aur har page par ek number hai. Pehli book ka number `0` hai, aur uske page `i` par `p[i]` hai.

Phir ek clerk `q` aur books likhta hai. Book `j`, `j = 1, 2, ..., q` ke liye, aise banti hai: wo ek purani book `f[j]` (`0` se `j - 1` tak koi bhi) leta hai, uske saare pages copy karta hai, aur sirf ek page badalta hai: nayi book ke page `x[j]` par `v[j]` hota hai. Ye wahi number bhi ho sakta hai jo wahan pehle se tha. Purani book waisi hi rehti hai.

Ab saari `q + 1` books sorted order me shelf par rakhi jaati hain. Do books compare karne ke liye wo **pehla page dekho jahan dono alag hain**. Is page par jis book ka number chhota hai wo pehle aati hai. Agar dono books saare pages par barabar hain, to chhote book number wali pehle aati hai.

**Shelf ke order me book numbers print karo.**

Function `shelfOrder(p, copies)` likho (Python aur C me: `shelf_order`) jo ye order lautaye.
