`n` sluice gates ek tree banate hain: gate `1` headworks par aur har doosra gate `i` gate `parent[i]` se juda.

Har gate ki settings `add low high` hain. Jab `x` unit ka flow usse guzarta hai, to kram se: flow `x + add` banta hai (`add` negative ho sakta hai); ab `low` se kam ho to `low` tak bhar diya jaata hai; `high` se zyada ho to `high` ho jaata hai.

Queries:

- `1 u add low high`: gate `u` ko nayi settings milti hain.
- `2 u v x`: `x` unit ka flow gate `u` se ikloute raaste se gate `v` tak jaata hai, raaste ke har gate se, `u` aur `v` samet. **Gate `v` se nikalne wala flow print karo.**

Function `throughGates(n, parent, gates, queries)` likho (Python aur C me: `through_gates`) jo type 2 queries ke jawab kram se lautaye.
