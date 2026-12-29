Tumhe roz ke passenger counts `a[1], a[2], ..., a[n]` diye hain. Lagaatar dino ke stretch `a[l..r]` (`l ≤ r`) ka **swing** `max(a[l..r]) - min(a[l..r])` hai; ek din ka swing `0`.

**Saare stretches ke swings ka sum, modulo `10^9 + 7`, print karo.** Remainder kabhi negative nahi.

Jaise `3 1 2 4` ke 10 stretches ke swings `0 0 0 0`, `2 1 2`, `2 3` aur `3` hain: sum `13`.

`totalSwing(a)` function likho (Python aur C me: `total_swing`). Stretches ek ek karke mat dekho: `10^5` dino me lagbhag `5 · 10^9` hain. Indices ke stack se har din ke liye gino ki wo **kitne stretches ka maximum** hai aur **kitne ka minimum**.
