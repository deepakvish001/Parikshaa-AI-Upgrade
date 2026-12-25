Athletics meet mein `a` athletes aur `e` events hain. `marks[i, v]` athlete `i` ka event `v` mein result hai, ek poora number; `0` matlab koi result nahi (finish nahi kiya, ya foul). **Race** mein (`is_race[v]` `True` hai) mark time hai aur sabse chhota best hai. Baaki events mein wo distance hai aur sabse bada best hai. Zero kabhi best nahi ginta.

Kisi result ke points:

- race mein: `1000 * best // mark`;
- warna: `1000 * mark // best`;
- `0` mark ke `0` points. Jis event mein koi result hi nahi, wahan sabko `0`.

Champion wo hai jiska total sabse bada ho. Tie mein jiske zyada events mein `1000` points hon wo jeetta hai; phir bhi tie ho to chhota number.

**`meet_points(marks, is_race)` likho.** `marks` shape `(a, e)` ka `int64` array hai aur `is_race` shape `(e,)` ka `bool` array. `(points, totals, champion)` return karo: ek `int64` array `(a, e)`, ek `int64` array `(a,)` aur ek integer. Program tumhara function NumPy ki aisi setting ke saath call karta hai ki **zero se koi bhi division error deta hai**. Inputs ko badalna nahi hai.
