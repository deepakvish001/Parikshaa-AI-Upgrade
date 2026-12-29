**`n` rows aur `m` columns ka board aise bharo ki wo magic ho aur row `r`, column `c` wale cell me `x` ho.** Agar kai hon, to koi bhi ek print karo.

- `1` se `n * m` tak har number theek ek baar likha jaata hai.
- Board **magic** hai jab ye teeno sahi hon:
  - saari rows ka total same ho;
  - saare columns ka total same ho;
  - 2 rows aur 2 columns ke saare blocks, jo saath wali rows aur saath wale columns se bante hain, same total rakhein.
- Ye teen totals aapas me alag ho sakte hain.
- `n` aur `m` dono even hain, aur kam se kam ek 4 se divide hota hai. Tab magic board hamesha hota hai.

Function `magicBoard(n, m, r, c, x)` likho (Python aur C me: `magic_board`) jo board lautaye.
