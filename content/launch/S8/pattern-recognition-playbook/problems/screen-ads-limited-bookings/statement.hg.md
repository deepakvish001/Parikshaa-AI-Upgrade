Mall ki ek dukaan apni badi screen ads ke liye kiraaye par deti hai. Use `n` requests mili. Request `i` ko screen minute `l[i]` se minute `r[i]` tak chahiye aur wo `p[i]` rupaye deti hai.

Screen par ek baar me ek ad chalta hai. Ad khatam hone ke baad agla load karne me dukaan ko `g` minutes lagte hain. Isliye accept kiya agla ad minute `r + g` ya uske baad hi shuru ho sakta hai, jahan `r` pichhle accept kiye ad ka ant hai.

Dukaan ka ek niyam aur hai: wo **zyada se zyada `k` requests** accept karti hai.

**Dukaan zyada se zyada kitne paise kama sakti hai, batao.** Wo koi request na bhi le.

Function `bestPay(g, k, l, r, p)` likho (Python aur C me: `best_pay`) jo ye lautaye.
