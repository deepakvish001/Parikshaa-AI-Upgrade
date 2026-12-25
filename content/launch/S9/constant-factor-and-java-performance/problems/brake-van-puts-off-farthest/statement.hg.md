Ek train stations `1, 2, ..., n` par kram se rukti hai. Uski brake van me zyada se zyada `cap` kg aa sakta hai.

Station `i` par pehle wo saare parcels utarte hain jinka destination `i` hai. Phir parcel `i` chadhta hai, jiska weight `weight[i]` aur destination `dest[i]` hai. Jab tak van me `cap` kg se zyada hai, guard ek parcel utaar deta hai: jiska **destination sabse door** ho. Sabse door wale same destination me se wo **jo sabse baad me chadha**. Naya parcel bhi utaara ja sakta hai.

Jo parcel kabhi utaara nahi gaya, wo apne destination tak pahunchta hai, chahe wo station `n` se aage ho.

**Kitne parcels apne destination tak pahunchte hain, aur unka total weight kitna hai?**

Function `brakeVanLoad(n, cap, weight, dest)` likho (Python aur C me: `brake_van_load`) jo ye do numbers lautaye.
