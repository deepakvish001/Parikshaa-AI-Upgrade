Count the non-empty groups whose smallest value plus largest value is at most `limit`. There are `n` players, each with a **speed value**. A squad is any **non-empty** group of players. A squad is **safe** when the smallest speed value in it plus the largest is **at most** `limit`. A squad with one player is safe when twice the value is at most `limit`.

**Count the safe squads.** Squads are different when they contain different players, even if the values are the same. The count can be huge, so print it modulo `998244353`.

Write the function `countSquads(speed, limit)` (in Python and C: `count_squads`) that returns this count.
