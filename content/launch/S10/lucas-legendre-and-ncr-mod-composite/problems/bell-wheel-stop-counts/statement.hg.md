Har remainder mod `p` ke liye gino ki kitne numbers `C(n, k)` wo chhodte hain.

`p` prime hai, aur `C(n, k)` `n` me se `k` cheezein chunne ke tareeke hain. Ek pahiye me `p` spokes hain, `0` se `p − 1`. `0` se `n` tak har `k` ke liye wo spoke `C(n, k) mod p` par rukta hai.

**Har spoke ke liye gino ki `n + 1` me se kitni baar wahan rukta hai.**

Function `stopCounts(n, p)` likho (Python aur C me: `stop_counts`) jo spokes `0, 1, …, p − 1` ki `p` gintiyan lautaye.
