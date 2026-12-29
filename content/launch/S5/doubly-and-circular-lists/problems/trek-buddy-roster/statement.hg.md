Buddy pointer wali linked list ki deep copy banao, phir dono lists par operations ke jawab do.

Card `p` me tent number `val[p]`, `next[p]`, aur `buddy[p]` (`0` matlab koi nahi) hai, jo kisi bhi card par, khud par bhi, ja sakta hai. Chain card `h` se shuru hokar har card se ek baar guzarti hai.

Copy me ids `n + 1` se `2n` wale naye cards hain, **list order me**: card `h` ki copy `n + 1`, doosre card ki `n + 2`, aur aise hi. Copy ka har arrow copy ke matching card par jaata hai.

Phir operations `1` se `2n` ke card `x` par:

- `val x`, `bud x`, `nxt x`: uska tent number, buddy id ya next id print karo (`0` matlab koi nahi);
- `setval x v`: tent number set karo;
- `setbud x y`: buddy set karo (`y` `0` se `2n`).

**Har `val`, `bud` aur `nxt` ka jawab print karo.** Ek card badalne se doosra kabhi nahi badalta.

`copyRoster(n, h, val, next, buddy)` likho (Python aur C me: `copy_roster`) jo cards `n + 1` se `2n` bhare.

> **Note:** Original cards par jaate buddy arrows, ya naye naam wale original cards, deep copy nahi.
