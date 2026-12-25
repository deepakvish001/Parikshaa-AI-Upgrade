The hostel cricket club has `n` players, and each has a **speed value**. A squad is any **non-empty** group of players. The coach calls a squad **safe** when the smallest speed value in it plus the largest speed value in it is **at most** `limit`. A squad with one player is safe when twice his value is at most `limit`.

**Count the safe squads.** Squads are different when they contain different players, even if the values are the same. The count can be huge, so print it modulo `998244353`.

Write the function `countSquads(speed, limit)` (in Python and C: `count_squads`) that returns this count.
