`n` students ek line me chalte hain, jo linked list hai. Student `i` ke placard par number `v[i]` hai. **Har line me positions `l` se `r` tak ke students ko ulta karo, aur aage se placard numbers print karo.** `l` se pehle aur `r` ke baad wale apni jagah rehte hain.

Jaise `5 12 26 40 31 7`, `l = 2`, `r = 5` ke saath, `5 31 40 26 12 7` banta hai.

Students `1` se `n` numbered hain. Student `h` sabse pehle chalta hai, aur `next[i]` student `i` ke peechhe wala, ya `0` agar `i` aakhri hai. `l` aur `r` positions hain, `h` ko `1` gin kar, student numbers nahi: position `1` `h` hai, position `2` `next[h]`, aur aage isi tarah.

`reverseBetween(nxt, n, head, l, r)` function likho (Python aur C me: `reverse_between`) jo wo positions **links badal kar** ulti kare, aur ab pehle chalne wala student lautaaye (`l = 1` par wo badalta hai). `nxt` me ek spare slot `nxt[n + 1]` hai, jise head ke aage **dummy** node bana sakte ho. Chaho to asli nodes bana lo, ya `v` aur `nxt` hi use karo, jahan `0`, `nullptr` / `null` ka kaam karta hai.
