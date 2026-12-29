Team bus ke money log ki har trip ke liye values ka board banao.

Har line `amount people night` hai, beech me spaces. `amount` wo hai jo team ko dena hai; negative amount refund hai. `night` `1` ya `0` hai. Khaali lines chhod do, aur `END` wali line log band karti hai.

Har trip ke liye, night trip par `cost = amount + 20` aur warna `cost = amount`:

- `share`: `cost // people`;
- `left`: `cost % people`;
- `shown`: `round(cost, -1)`;
- `best`: ab tak ki saari trips me sabse bada `cost`.

**Function `trip_board(lines)` likho.** `lines` me `END` se pehle ki text lines hain. Har trip ke liye ek tuple `(share, left, shown, best)` ki list, aur night trips ki ginti **return karo**.
