Ek jagged grid (alag length wali rows) ke numbers diagonal ke hisaab se likho. `n` shelves hain, ek ke neeche ek. Sab ek hi left deewar se shuru hoti hain, par unme kitabon ki ginti alag alag hai. Har kitaab ka ek number hai.

Shelf `i` me position `j` wali kitaab (dono 0 se gine jaate hain, shelf 0 sabse upar) **slant** `i + j` par hoti hai.

Pehle slant 0 padha jaata hai, phir slant 1, aur aise hi aage. **Ek slant ke andar neeche wali shelf se upar wali shelf ki taraf jao**, yaani bottom-left se top-right. Jahan shelf me kitaab nahi hai, wo jagah chhod di jaati hai.

**Kitabon ke number isi padhne wale kram me likho**, aur time kitabon ki ginti ke saath seedha badhna chahiye.

Function `diagonalOrder(n, rows)` likho (Python aur C me: `diagonal_order`) jo numbers ko usi kram me lautaye.
