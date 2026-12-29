Ek recruitment desk sales ke log dhoondhta hai. Reader har resume se numbers nikaalta hai: salary, mahinon mein experience, dinon mein notice period. Desk par Ritu kehti hai: "Experience 35 mahine ho ya 36, mere liye ek hi baat hai. Par ek salary barah guna zyada thi: resume mein mahine ki likhi thi, aur reader ne use saal ki tarah likh diya. In dono ko ek hi dabbe mein mat daalo."

**`number_report(rules, rows)` likho.** Har row ek dict hai jisme `field`, `key` (sachcha number) aur `read` (reader ka number, ya `None`) hain. `rules` har field ke liye `abs` aur `pct` wala dict deta hai.

Number `r` number `k` ke **close** hai jab wo `k` se zyada se zyada `abs` door ho, **ya** `k` ke zyada se zyada `pct` percent door. Theek limit par bhi close hai. Percent hamesha `k` ka hota hai, yaani doosre number ka.

Har row ko in mein se pehla do jo sach ho:

1. `missing`: `read` `None` hai.
2. `right`: `read` `key` ke close hai.
3. `unit`: `read * 12` `key` ke close hai, ya `read` `key * 12` ke close hai. Mahine aur saal mil gaye.
4. `high`: `read` `key` se bada hai.
5. `low`: baaki sab.

Ek dict return karo jo `rules` ki har field ke liye paanch ginti wala dict de. Paancho naam hamesha hote hain, ginti `0` ho tab bhi.
