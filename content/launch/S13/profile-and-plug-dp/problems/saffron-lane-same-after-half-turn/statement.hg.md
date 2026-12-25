Pampore me kesar ka ek khet plots ka grid hai, jisme `r` rows aur `c` columns hain. Rows upar `0` se aur columns left me `0` se gine jaate hain. Maalik visitors ke liye ek lane chahta hai. Lane ek **closed loop** hai: wo common sides se plot se plot jaati hai, kisi plot par do baar nahi jaati, aur apne pehle plot par laut aati hai. Isliye usme kam se kam 4 plots hain.

Ek drone upar se khet ki photo lega. Photo ko ulta karne par (aadha chakkar ghumane par) wo waisi hi dikhni chahiye. Ye ghumav plot `(i, j)` ko plot `(r - 1 - i, c - 1 - j)` ki jagah le jaata hai. Isliye agar lane me do plots ke beech ek step hai, to ghumi hui jagahon ke do plots ke beech bhi step hona chahiye.

Har plot par ek sign hai:

- `.` : lane is plot ko use kar sakti hai ya nahi bhi.
- `#` : is plot par pump hai, aur lane ise use nahi kar sakti.
- `*` : is plot par view point hai, aur lane ko ise use karna hi hai.

Signs ka ghumane ke baad waisa hi dikhna zaroori nahi; sirf lane ka zaroori hai.

**Mumkin lanes ko `1000000007` ke modulo me gino.** Do lanes alag hain agar ek me aisa step hai jo doosri me nahi. Walk kahan se shuru hui aur kis direction me gayi, isse fark nahi padta.

Function `countLanes(r, c, grid)` likho (Python aur C me: `count_lanes`) jo ye number lautaye.
