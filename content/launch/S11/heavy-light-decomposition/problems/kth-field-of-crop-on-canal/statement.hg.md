Ek delta ke canal network me `n` sluice gates tree ki tarah jude hain. Gate `1` headworks par hai, aur har doosra gate `i` ek nahar se gate `parent[i]` se juda hai. Gate `i` fasal `crop[i]` wale kheton ko paani deta hai.

Ek inspector gate `a` se gate `b` tak ikloute raaste se jaata hai, aur raaste ke har gate se guzarta hai, `a` aur `b` samet. Har query `(a, b, c, k)` ke liye **fasal `c` wala `k`-wa gate print karo jo use milta hai**, `a` se safar ke kram me ginte hue. Agar raaste me fasal `c` ke `k` se kam gates hain to `-1` print karo.

Function `kthGates(n, parent, crop, queries)` likho (Python aur C me: `kth_gates`) jo jawab kram se lautaye.
