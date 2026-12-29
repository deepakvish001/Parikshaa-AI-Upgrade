Har round naye number tak ginti wale circle se dost kis order me nikalte hain, print karo.

`n` dost, `1` se `n` numbered, circle me baithe hain. Har round me jiski baari hai wo "1" bolta hai aur ginti right ki taraf chalti hai. `k` bolne wala **nikal jaata hai**; agla round uske theek baad wale se. Round 1 dost `1` se. Counts `k_1, k_2, ..., k_n` hain, to `n` rounds ke baad sab nikal chuke.

**Dost nikalne ke order me print karo.**

Counts `10^9` tak ho sakte hain, par `r` ka circle har `r` steps me dohraata hai, aur right me `m` jagah left me `r - m` jagah hai. Hamesha **chhota** raasta chalo to kul chalna zyada se zyada `2 · 10^6` steps hai.

`leaveOrder(n, chits)` likho (Python aur C me: `leave_order`). **Circular doubly linked list** (arrays `nxt[p]`, `prv[p]`) rakho, dono taraf chalo aur O(1) me hatao.

> **Note:** `k` bache doston ka multiple plus 1 ho (jaise `k = 1`) to shuru karne wala nikalta hai. `k` bache doston ka multiple ho to usse theek pehle wala.
