Ek ward me `1` se `k` number wale `k` beds hain, shuru me sab khaali. Events ek ke baad ek hote hain:

- `A p` : patient `p` aata hai. Wo **sabse chhote number wala khaali bed** leta hai. Koi bed khaali na ho to waiting line me lag jaata hai.
- `L p` : patient `p` jaata hai. Bed wala patient apna bed khaali karta hai, aur waiting line ka pehla patient turant wo bed le leta hai. Jo abhi wait kar raha hai wo bas line se nikal jaata hai.

Har patient zyada se zyada ek baar aata hai aur ek baar jaata hai, aur aane ke baad hi jaata hai.

**Har arrival ke liye, arrivals ke kram me, batao us patient ko kaunsa bed mila, ya `0` agar kabhi nahi mila.**

Function `assignBeds(k, kinds, ids)` likho (Python aur C me: `assign_beds`) jo ye numbers lautaye.
