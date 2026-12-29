There are `n` players; player `i` has `r[i]` runs and fitness `f[i]`. Pick a squad of **at least 1 and at most `k`** players. A squad is only as fit as its least fit player:

`strength = (sum of the runs of the squad) × (smallest fitness in the squad)`

**For each trial, print the largest strength of any squad.** `k` may be larger than `n`, and players with equal fitness can be in one squad.

There are `t` trials. Write the function `strongestSquad(r, f, k)` (in Python and C: `strongest_squad`) for one trial. With up to `10^5` players, trying every squad, or sorting again for every choice of the least fit player, is too slow. The strength can reach `10^17`: use 64-bit integers (and `BigInt` for the product in JavaScript).
