`n` cadets ek line me khade hain, jo linked list hai. Aage se ise size `1`, phir `2`, phir `3`, aur aage isi tarah ke groups me kaato. **Har group ghoom jaata hai** (ulta ho jaata hai) par apni jagah rehta hai. **Har line ke liye drill ke baad aage se cadet numbers print karo.**

Aakhri group me apne size se **kam** cadets ho sakte hain. Chhota group **tabhi ghoomta hai jab usme even cadets hon**; odd hon to order waisa hi rehta hai.

Jaise `4 7 1 3 6 2 5` ke groups `[4]`, `[7 1]`, `[3 6 2]`, `[5]` hain, aur `4 1 7 2 6 3 5` banta hai. `2 5 3 1 4` me `[2]`, `[5 3]` aur even size ka chhota `[1 4]` hai, aur `2 3 5 4 1` banta hai.

Cadets `1` se `n` numbered hain; `h` sabse aage hai, aur `next[i]` cadet `i` ke peechhe wala, ya `0` agar `i` aakhri hai.

`turnGroups(nxt, n, head)` function likho (Python aur C me: `turn_groups`) jo ye **links badal kar** kare aur naya aage wala cadet lautaaye. `nxt` me ek spare slot `nxt[n + 1]` hai, jise head ke aage **dummy** node bana sakte ho. Chaho to asli nodes bana lo, ya `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.
