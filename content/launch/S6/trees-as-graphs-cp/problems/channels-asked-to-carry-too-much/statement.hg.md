Ek canal tree me `n` gaon `n - 1` channels se jude hain. Paani gaon `1` par aata hai. Gaon `i` ko har din `need[i]` units chahiye, aur channel `j` din me zyada se zyada `cap[j]` units le ja sakta hai.

Kisi gaon ka saara paani gaon `1` se us tak ke ikalaute raaste se jaata hai. Isliye ek channel **un sab gaon ki zaroorat** le jaata hai jinhe paani usse hokar milta hai. Agar ye total uski capacity se **zyada** hai to channel **overloaded** hai. Total capacity ke theek barabar ho to theek hai.

**Overloaded channels gino.**

Function `overloaded(n, need, u, v, cap)` likho jo ye count lautaye.
