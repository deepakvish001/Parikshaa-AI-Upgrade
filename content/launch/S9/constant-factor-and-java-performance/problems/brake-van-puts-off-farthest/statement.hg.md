**Kitne parcels apne destination tak pahunchte hain, aur unka total weight kitna hai, batao.**

- Train stations `1, 2, ..., n` par kram se rukti hai. Brake van me zyada se zyada `cap` kg aa sakta hai.
- Station `i` par pehle wo parcels utarte hain jinka destination `i` hai. Phir parcel `i` chadhta hai, weight `weight[i]` aur destination `dest[i]`.
- Jab tak van me `cap` kg se zyada hai, ek parcel utaara jaata hai: jiska **destination sabse door** ho. Unme se **jo sabse baad me chadha**. Naya parcel bhi utaara ja sakta hai.
- Jo parcel kabhi utaara nahi gaya wo apne destination tak pahunchta hai, chahe wo station `n` se aage ho.

Function `brakeVanLoad(n, cap, weight, dest)` likho (Python aur C me: `brake_van_load`) jo ye do numbers lautaye.
