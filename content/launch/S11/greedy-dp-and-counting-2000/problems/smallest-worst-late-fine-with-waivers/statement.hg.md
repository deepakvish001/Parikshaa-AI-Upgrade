Clearing desk par `n` files hain. File `i` ko `t[i]` minute ka kaam chahiye, wo minute `d[i]` par due hai, aur uska fine rate `w[i]` hai. Desk minute `0` se shuru hoti hai aur ek baar me ek file leti hai. Agar file `i` minute `f` par poori hoti hai, to uska fine `w[i] · max(0, f − d[i])` hai.

Manager zyada se zyada `k` files **waive** kar sakta hai. Waive ki hui file hat jaati hai: uska na time lagta hai na fine. Baaki files kisi bhi order me ho sakti hain.

**Sabse bade ek fine ko jitna ho sake chhota karo, aur use print karo.** Ye fines ka total nahi hai. Agar bachi hui har file time par ho sake, to jawab `0` hai.

Function `smallestWorstFine(k, t, d, w)` likho (Python aur C me: `smallest_worst_fine`).
