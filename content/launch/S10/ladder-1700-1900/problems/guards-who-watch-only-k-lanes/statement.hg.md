Jab ek guard sirf `K` lanes dekh sake, tab tree ki har lane dekhne wale sabse saste guards nikaalo.

`n` junctions `n − 1` lanes se jude hain. Junction `1` gate hai, aur kinhi do junctions ke beech theek ek raasta hai. `i ≥ 2` wale junction `i` ki lane junction `parent[i]` tak jaati hai, aur `parent[i] < i`.

Junction `v` par guard ka kharch `c[v]` hai. Guard `v` se judi **zyada se zyada `K`** lanes dekh sakta hai, kaunsi ye tum chuno. **Har lane par** uske do siron me se kisi ek ke guard ki **nazar honi chahiye**. Ek junction par zyada se zyada ek guard.

**Sabse kam total kharch lautao.**

Function `minGuardCost(n, K, cost, parent)` likho (Python aur C me: `min_guard_cost`).
