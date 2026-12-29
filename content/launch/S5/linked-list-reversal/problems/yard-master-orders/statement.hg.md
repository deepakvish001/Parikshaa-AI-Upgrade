`n` coaches ki rake engine ke paas se shuru hone wali linked list hai. `q` orders hain, har ek me engine wale sire se `1` se gine do positions `l` aur `r`. Order positions `l` se `r` ke coaches ko **ulta** karta hai. Har order rake par waisi hi lagta hai jaisi pichhle orders ne chhodi. **Saare orders ke baad engine wale sire se coach numbers print karo.**

Jaise `3 1 6 2 5 4` par orders `2 4` phir `1 3` se `3 2 6 1 5 4`, phir `6 2 3 1 5 4` banta hai.

Coaches `1` se `n` numbered hain. `h` engine ke paas hai, aur `next[i]` coach `i` ke peechhe wala, ya `0` agar `i` doosre sire par hai.

`flipStretch(nxt, n, head, l, r)` function likho (Python aur C me: `flip_stretch`) jo ek order **links badal kar** kare aur ab engine ke paas wala coach lautaaye. Har order par ek baar call karo. `nxt` me ek spare slot `nxt[n + 1]` hai, jise head ke aage **dummy** node bana sakte ho. Chaho to asli nodes bana lo, ya `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** `5 · 10^4` coaches aur `3 · 10^4` orders ho sakte hain, isliye har order par poori rake dobara banana bahut slow hai. Saare orders ke `r` ka jod zyada se zyada `2 · 10^6` hai: ek order ka kaam `r` par depend kare, `n` par nahi.
