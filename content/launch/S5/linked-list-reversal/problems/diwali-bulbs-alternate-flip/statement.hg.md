`n` bulbs ki string ek linked list hai. Plug wale sire se ise `k` ke groups me kaato. **Group 1 palto** (ulta karo), **group 2 rehne do**, group 3 palto, aur aage isi tarah. Groups apni jagah rehte hain. **Har string ke liye naye order me bulb numbers print karo.**

Aakhri group me **`k` se kam bulbs** ho sakte hain. Wo bhi apni baari maanta hai: odd number wala group ho to palta, even ho to waisa hi.

Jaise `6 2 8 1 4 7 3 5`, `k = 3` ke saath, groups `6 2 8`, `1 4 7`, `3 5` hain aur `8 2 6 1 4 7 5 3` banta hai.

Bulbs `1` se `n` numbered hain; `h` plug wale sire par hai, aur `next[i]` bulb `i` ke baad wala, ya `0` agar `i` aakhri hai.

`flipAlternate(nxt, head, k)` function likho (Python aur C me: `flip_alternate`) jo links badal kar naya order banaye aur plug wale sire ka naya bulb lautaaye. Nayi list mat banao. Asli nodes bana sakte ho, ya `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** String me `10^5` bulbs ho sakte hain aur `k` bada ho sakta hai. Har bulb ko bas kuch hi baar chhuo.
