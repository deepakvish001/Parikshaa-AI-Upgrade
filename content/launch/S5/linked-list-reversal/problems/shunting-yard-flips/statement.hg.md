`n` coaches ki rake ek linked list hai. Us par moves lagao, har move me teen numbers `l`, `r`, `p`. **Har rake ke saare moves order me karo aur coaches aage se peechhe print karo.**

1. Places `l` se `r` (aage se, `1` se gin kar) ke coaches ko ek tukde ke roop me **kaat** lo; baaki judh jaata hai.
2. Tukde ko **ulta** karo: aakhri coach pehla ban jaata hai.
3. Use **bachi rake ke `p`-th coach ke baad jodo**; `p = 0` ho to sabse aage.

`p` tukda katne ke baad gina jaata hai, yaani `0 ≤ p ≤ n − (r − l + 1)`.

Jaise `4 1 6 2 5 3`, `l = 2`, `r = 4`, `p = 3`: tukda `1 6 2` palat kar `2 6 1`, baaki `4 5 3`, aur nateeja `4 5 3 2 6 1`.

Coaches `1` se `n` numbered hain; `h` sabse aage hai, aur `next[i]` coach `i` ke peechhe wala, ya `0` agar `i` aakhri hai.

`shunt(nxt, l, r, p)` function likho jo ek move **sirf links badal kar** kare. `nxt` ka slot `0` rake ke aage dummy rakho: `nxt[0]` hamesha aage wala coach hai. Coaches ko array me copy mat karo. Chaho to asli nodes bana sakte ho.

> **Note:** Rake me `2000` coaches aur `2000` moves ho sakte hain. Ek move rake par kuch baar chal sakta hai, par har coach ko dobara aage se dhoondhna bahut slow hai.
