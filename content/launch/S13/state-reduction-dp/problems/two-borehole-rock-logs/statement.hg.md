**Logs `A` aur `B` ko align karne ka sabse kam kharcha batao, ya `-1` agar wo `limit` se bada hai.** Har log ek string hai, har metre ka ek letter. Dono ko upar se neeche padhte hue poora in hisson me baanto:

- **Pair:** dono ka agla metre; letters same to free, warna `change`.
- **Lost block:** ek log ke agle `L ≥ 1` metre bina partner; kharcha `open + step · L`.

Block ek hi log me. `A` ka lost block `B` wale ke bagal me ho to do blocks, dono `open` dete hain.

`matchCost(a, b, change, open, step, limit)` likho (Python aur C me: `match_cost`) jo jawab lautaye.
