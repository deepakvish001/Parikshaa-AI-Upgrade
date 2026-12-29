AI reader ne resumes se jo numbers nikaale unhe baanto: missing, sahi, galat unit, zyada ya kam.

Ek recruitment desk ke liye experience 35 mahine ho ya 36, ek hi baat hai. Par ek salary barah guna zyada thi: mahine ki rakam ko saal ki maan liya gaya.

**`number_report(rules, rows)` likho.** Har row ek dict hai jisme `field`, `key` (sachcha number) aur `read` (reader ka number, ya `None`) hain. `rules` har field ke liye `abs` aur `pct` wala dict deta hai.

Number `r` `k` ke **close** hai jab wo `k` se zyada se zyada `abs` door ho, **ya** `k` ke zyada se zyada `pct` percent door. Theek limit par bhi close hai. Percent hamesha `k` ka hota hai, yaani doosre number ka.

Har row ko in mein se pehla do jo sach ho:

1. `missing`: `read` `None` hai.
2. `right`: `read` `key` ke close hai.
3. `unit`: `read * 12` `key` ke close hai, ya `read` `key * 12` ke close hai.
4. `high`: `read` `key` se bada hai.
5. `low`: baaki sab.

**Ek dict return karo**, `rules` ki har field se paanch ginti wale dict tak. Paancho naam hamesha hote hain, ginti `0` ho tab bhi.
