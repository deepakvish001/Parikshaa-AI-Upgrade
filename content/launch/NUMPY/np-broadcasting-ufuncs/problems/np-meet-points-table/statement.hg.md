**`meet_points(marks, is_race)` likho.** `marks` shape `(a, e)` ka `int64` array hai: `marks[i, v]` athlete `i` ka event `v` me result hai, `0` matlab koi result nahi. `is_race` shape `(e,)` ka `bool` array hai. `(points, totals, champion)` return karo: `int64` array `(a, e)`, `int64` array `(a,)` aur ek integer.

**Race** me (`is_race[v]` `True`) mark time hai aur sabse chhota best; warna doori hai aur sabse bada best. Zero kabhi best nahi ginta. Points:

- race me: `1000 * best // mark`;
- warna: `1000 * mark // best`;
- `0` mark ke `0` points. Bina result wale event me sabko `0`.

Champion ka total sabse bada hai; tie me jiske zyada events me `1000` points hon; phir bhi tie ho to chhota number.

Program tumhara function NumPy ki aisi setting ke saath call karta hai ki **zero se koi bhi division error deta hai**. Inputs ko mat badlo.
