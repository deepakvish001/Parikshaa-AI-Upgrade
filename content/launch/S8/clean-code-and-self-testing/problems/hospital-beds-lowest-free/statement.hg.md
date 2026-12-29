Har aane wale patient ko sabse chhote number wala khaali bed do, sab bhare hon to waiting line.

Ward me `1` se `k` number wale `k` beds hain, shuru me sab khaali. Events:

- `A p` : patient `p` aata hai aur **sabse chhote number wala khaali bed** leta hai. Koi bed khaali na ho to waiting line me lagta hai.
- `L p` : patient `p` jaata hai. Bed wala patient bed khaali karta hai, aur waiting line ka pehla patient turant wo bed le leta hai. Wait karne wala bas line se nikal jaata hai.

Har patient zyada se zyada ek baar aata aur ek baar jaata hai, aur aane ke baad hi jaata hai.

**Har arrival ke liye, arrivals ke order me, us patient ko mila bed return karo, ya `0` agar kabhi nahi mila.**

Function `assignBeds(k, kinds, ids)` likho (Python aur C me: `assign_beds`) jo ye numbers lautaye.
