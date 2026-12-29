**Aadha chakkar ghumane par same dikhne wale closed loops gino, modulo `1000000007`.** Khet me `r` rows aur `c` columns hain, upar aur left se `0` se number.

Lane common sides se plot se plot jaati hai, koi plot do baar nahi aur shuru par lautti hai, to kam se kam 4 plots. Half turn plot `(i, j)` ko `(r - 1 - i, c - 1 - j)` par le jaata hai: do plots ke beech step ho to ghume hue do plots ke beech bhi step ho.

- `.`: lane plot use kar sakti hai.
- `#`: use nahi kar sakti.
- `*`: use karna hi hai.

Signs ka symmetric hona zaroori nahi. Ek me aisa step ho jo doosri me nahi to lanes alag; shuruaat aur direction se fark nahi.

`countLanes(r, c, grid)` likho (Python aur C me: `count_lanes`) jo ye number lautaye.
