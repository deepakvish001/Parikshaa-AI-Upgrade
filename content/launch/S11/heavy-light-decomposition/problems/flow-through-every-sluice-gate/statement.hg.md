Ek delta canal network me `n` sluice gates tree ki tarah jude hain, gate `1` headworks par aur har doosra gate `i` gate `parent[i]` se juda.

Har gate ki teen settings `add low high` hain. Jab `x` unit ka flow usse guzarta hai to kram se teen kaam hote hain. Flow `x + add` ban jaata hai (`add` negative ho sakta hai: risaav). Agar ab wo `low` se kam hai to ek talab use `low` tak bhar deta hai. Agar `high` se zyada hai to extra paani gir jaata hai aur `high` aage jaata hai.

Queries ko kram se process karo:

- `1 u add low high`: gate `u` ko nayi settings milti hain.
- `2 u v x`: `x` unit ka flow gate `u` se shuru hokar ikloute raaste se gate `v` tak jaata hai. Wo raaste ke har gate se guzarta hai, `u` aur `v` samet. **Gate `v` se nikalne wala flow print karo.**

Function `throughGates(n, parent, gates, queries)` likho (Python aur C me: `through_gates`) jo type 2 queries ke jawab kram se lautaye.
