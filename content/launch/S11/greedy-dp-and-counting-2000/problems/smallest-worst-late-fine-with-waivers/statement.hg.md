`n` files hain. File `i` ko `t[i]` minute kaam chahiye, wo minute `d[i]` par due hai, aur uska fine rate `w[i]` hai. Kaam minute `0` se shuru hota hai, ek baar me ek file. File `i` minute `f` par poori ho to uska fine `w[i] · max(0, f − d[i])` hai.

Zyada se zyada `k` files **waive** kar sakte ho. Waive ki hui file ka na time lagta hai na fine. Baaki files kisi bhi order me ho sakti hain.

**Sabse bade ek fine ko jitna ho sake chhota karo, aur use print karo** (total nahi). Agar bachi hui har file time par ho sake, to jawab `0` hai.

Function `smallestWorstFine(k, t, d, w)` likho (Python aur C me: `smallest_worst_fine`).
