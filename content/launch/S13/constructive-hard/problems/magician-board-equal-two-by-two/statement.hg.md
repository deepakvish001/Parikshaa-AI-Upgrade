Ujjain ke ek mele me jaadugar Rukhsana `n` rows aur `m` columns ka board banati hai. Wo us par `1` se `n * m` tak har number theek ek baar likhti hai. Board **magic** hai jab ye teeno baatein sahi hon:

- saari rows ka total same ho;
- saare columns ka total same ho;
- 2 rows aur 2 columns ke saare blocks, jo saath wali rows aur saath wale columns se bante hain, same total rakhein.

Ye teen totals aapas me alag ho sakte hain. Phir ek mehmaan ek cell aur ek number chunta hai: row `r` aur column `c` wale cell me number `x` hona chahiye.

**Board aise bharo ki wo magic ho aur mehmaan ke cell me `x` ho.** `n` aur `m` dono even hain, aur kam se kam ek 4 se divide hota hai. Tab magic board hamesha hota hai. Agar kai hon, to koi bhi ek print karo.

Function `magicBoard(n, m, r, c, x)` likho (Python aur C me: `magic_board`) jo board lautaye.
