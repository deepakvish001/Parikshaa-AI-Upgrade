The district cricket academy in Kanpur holds trials for its new batting squad. Coach Saxena has `n` players. Player `i` scored `r[i]` runs in the trial matches and has a fitness score `f[i]` from the yo-yo test.

The coach picks a squad of **at least 1 and at most `k`** players. He rates a squad like this: a squad is only as fit as its **least fit** player, so

`strength = (sum of the runs of the squad) × (smallest fitness in the squad)`.

**For each trial, print the largest strength of any squad of 1 to `k` players.**

A squad may have fewer than `k` players, and `k` may even be larger than `n`. Players with the same fitness are allowed in the same squad.

There are `t` trials (test cases). Write the function `strongestSquad(r, f, k)` (in Python and C: `strongest_squad`) that returns the answer for one trial. With up to `10^5` players, trying every squad, or sorting again for every choice of the least fit player, is too slow. The strength can reach `10^17`: use 64-bit integers (and `BigInt` for the product in JavaScript).
