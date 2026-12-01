Yahi trick grid par bhi chalti hai. Ab update kehta hai: "`(r1, c1)` se `(r2, c2)` tak har cell me `x` jodo". 1D me tumne ek shuru aur ek ant mark kiya tha. 2D me tum difference grid `d` ke **4 kone** mark karte ho:

- `d[r1][c1] += x`: block shuru karo.
- `d[r1][c2+1] -= x`: use right me roko.
- `d[r2+1][c1] -= x`: use neeche roko.
- `d[r2+1][c2+1] += x`: ye cell do baar ruka, isliye use wapas jodo.

Ye phir se inclusion-exclusion hai. `(2, 2)` se `(3, 4)` tak ke block ke 4 marks ye rahe:

| mark | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | . | . | . | . | . |
| r2 | . | +x | . | . | -x |
| r3 | . | . | . | . | . |
| r4 | . | -x | . | . | +x |

Ant me `d` ka **2D prefix sum** lo. `+x` `(2, 2)` se right aur neeche failta hai. 2 minus marks use column 4 ke baad aur row 3 ke baad kaat dete hain, aur aakhri `+x` do baar kate hisse ko theek karta hai.

Har update O(1) hai aur aakhri pass O(n·m), to `k` updates kul O(k + n·m) lete hain, O(k·n·m) tak ki jagah. `d` ko size `(n+2) × (m+2)` chahiye, taaki aakhri row aur column par `r2 + 1` aur `c2 + 1` maujood rahein.

Diwali par 4 × 5 tiles ka ek aangan lo. 3 parivaar diye rakhte hain:

- `(1, 1)` se `(2, 3)` tak har tile par 2 diye.
- `(2, 2)` se `(4, 4)` tak har tile par 3 diye.
- `(3, 1)` se `(4, 5)` tak har tile par 1 diya.

Tile `(2, 2)` pehle 2 blocks me hai, to use 2 + 3 = 5 diye milte hain. Tile `(1, 4)` kisi me nahi hai.

**Hal kiya udaharan 3** 3 blocks mark karta hai, `d` print karta hai, phir 2D prefix in place chalata hai aur har tile ke diye print karta hai. `d` ki row 3 me `+2` dhoondho: wo pehle block ka corner fix hai, `(2+1, 3+1)` par.
