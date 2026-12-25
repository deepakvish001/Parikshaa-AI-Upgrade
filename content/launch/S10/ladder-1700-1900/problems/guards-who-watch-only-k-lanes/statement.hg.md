Ek cargo yard me `n` junctions `n − 1` lanes se jude hain. Junction `1` gate hai, aur kisi bhi do junctions ke beech theek ek raasta hai. Har `i ≥ 2` wale junction `i` se junction `parent[i]` tak ek lane hai, aur `parent[i] < i`.

Security chief kisi bhi junction par guard khada kar sakta hai. Junction `v` par guard ka kharch `c[v]` hai. Wo `v` ko chhoone wali lanes me se **zyada se zyada `K`** dekh sakta hai, aur kaunsi ye tum chunte ho. **Har lane** ke do siron me se kisi ek par khade guard ko **us par nazar rakhni hai**. Ek junction par zyada se zyada ek guard.

**Sabse chhota total kharch batao.**

Function `minGuardCost(n, K, cost, parent)` likho (Python aur C me: `min_guard_cost`) jo ise lautaye.
