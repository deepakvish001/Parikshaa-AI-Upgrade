Ek bazaar saare phone payments ka ek log rakhta hai, time ke order me. Payment `i` second `time[i]` par customer `payer[i]` ne shop `shop[i]` ko `amount[i]` rupaye ka kiya.

Log aksar do baar tap kar dete hain. Ek payment **double tap** hai agar pehle wala koi **counted** payment usi customer, usi shop aur usi amount ka hai, aur usse zyada se zyada `w` second pehle hua tha. Double tap hata diya jaata hai. Baaki har payment count hota hai. Hataya hua payment baad wale ko kabhi nahi rokta.

Har shop ka ek **total** (uske counted amounts ka jod) aur **customers ki ginti** (uske counted payments me alag customers) hoti hai.

**Shops ko rank karo aur pehli `k` shops lautao.** Bada total pehle aata hai. Total barabar ho to zyada customers wali pehle. Dono barabar hon to chhota shop number pehle. Agar `k` se kam shops hain to sab lautao.

Function `shopRanking(k, w, time, payer, shop, amount)` likho (Python aur C me: `shop_ranking`) jo har shop ka number, total aur customers ki ginti rank order me lautaye.
