`colours_first(photos)` ko theek karo taaki wo colour axis ko sach me doosri jagah par laaye.

`photos` ke 4 axes hain, `(b, h, w, c)` = (photos, rows, columns, colours). Har **pixel** (ek dot) me `c` numbers saath saath hain, jaise red, green aur blue. Result `(b, c, h, w)` hona chahiye: har photo ke `c` **planes**, har plane `h` rows aur `w` columns ki sirf ek colour wali table.

Starter function koi error nahi deta aur shape bhi sahi lautata hai, aur ek colour wali photos theek dikhti hain. Par colour photos me red plane me green aur blue ke numbers bhi aa jaate hain.

**Bug dhundo aur theek karo.** Photo `p` ke row `i`, column `j` wale pixel ka colour `k` lautaye array me photo `p`, plane `k`, row `i`, column `j` par hona chahiye.

`photos` ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
