**Har order ke liye batao ki use kis number ka rider le jaata hai.**

- `k` riders hain, `1` se `k` numbered, minute `0` par sab free, aur `n` orders.
- Order `i` minute `t[i]` par aata hai aur ek rider ko `d[i]` minutes busy rakhta hai.
- Orders theek aane ke order me baante jaate hain.
- Koi rider free ho to **sabse chhote number** wala free rider turant le leta hai.
- Sab busy hon to order rukta hai aur pehle us minute par shuru hota hai jab koi free ho, phir sabse chhote free number ke saath.
- Minute `s` par shuru karne wala rider minute `s + d[i]` par free hota hai aur usi minute agla order le sakta hai. Baad wale orders ruke order se aage nahi jaate.

`assignRiders(k, t, d)` likho (Python aur C me: `assign_riders`) jo ye numbers order se lautaye.
