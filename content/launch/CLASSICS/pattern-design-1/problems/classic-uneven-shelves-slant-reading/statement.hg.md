Ek school library me `n` shelves hain, ek ke neeche ek. Saari shelves ek hi left deewar se shuru hoti hain, par unme kitabon ki ginti alag alag hai. Har kitaab ka ek number hai.

Shelf `i` me position `j` wali kitaab (dono 0 se gine jaate hain, shelf 0 sabse upar) **slant** `i + j` par hoti hai.

Librarian pehle slant 0 padhti hai, phir slant 1, aur aise hi aage. **Ek slant ke andar wo neeche wali shelf se upar wali shelf ki taraf jaati hai**, yaani bottom-left se top-right. Jahan shelf me kitaab nahi hai, wo jagah chhod di jaati hai.

**Kitabon ke number usi kram me likho jisme wo padhti hai**, aur time kitabon ki ginti ke saath seedha badhna chahiye.

Function `diagonalOrder(n, rows)` likho (Python aur C me: `diagonal_order`) jo numbers ko usi kram me lautaye.
