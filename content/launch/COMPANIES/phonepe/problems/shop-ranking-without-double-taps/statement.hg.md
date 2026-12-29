Payments time ke order me aate hain: payment `i` second `time[i]` par customer `payer[i]` ne shop `shop[i]` ko `amount[i]` rupaye ka kiya. **Shops ko rank karo aur pehli `k` shops lautao.**

- Payment **double tap** hai agar pehle wala koi **counted** payment usi customer, shop aur amount ka hai, aur zyada se zyada `w` second pehle hua tha.
- Double tap hata diya jaata hai. Baaki har payment count hota hai. Hataya payment baad wale ko nahi rokta.
- Har shop ka ek **total** (counted amounts ka jod) aur **customers ki ginti** (counted payments me alag customers) hai.
- Bada total pehle; phir zyada customers; phir chhota shop number.
- `k` se kam shops hon to sab lautao.

Function `shopRanking(k, w, time, payer, shop, amount)` likho (Python aur C me: `shop_ranking`) jo har shop ka number, total aur customers ki ginti rank order me lautaye.
