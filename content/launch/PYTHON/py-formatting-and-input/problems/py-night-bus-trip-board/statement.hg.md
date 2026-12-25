Cricket wali raat ke baad team bus paison ka log rakhti hai, har line mein ek trip: `amount people night`, beech mein spaces. `amount` wo hai jo team ko trip ka dena hai; negative amount refund hai. `night` `1` ya `0` hai, aur night trip amount mein `20` jodti hai. Log ki kuch lines khaali hain, unhe chhod do. `END` wali line log band karti hai.

Har trip ke liye, night trip par `cost = amount + 20` aur warna `cost = amount`:

- `share`: `cost // people`;
- `left`: `cost % people`;
- `shown`: `round(cost, -1)`;
- `best`: ab tak ki saari trips mein sabse bada `cost`.

**Function `trip_board(lines)` likho.** `lines` mein `END` se pehle ki text lines hain. Har trip ke liye ek tuple `(share, left, shown, best)` ki list, aur night trips ki ginti return karo.
