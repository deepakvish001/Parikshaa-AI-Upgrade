`n` sluice gates ek tree banate hain. Gate `1` headworks par hai, aur har doosra gate `i` gate `parent[i]` se juda hai. Gate `i` fasal `crop[i]` wale kheton ko paani deta hai.

Ek inspector gate `a` se gate `b` tak ikloute raaste se jaata hai, raaste ke har gate se, `a` aur `b` samet. Har query `(a, b, c, k)` ke liye **fasal `c` wala `k`-wa gate print karo jo use milta hai**, `a` se safar ke kram me ginte hue. Raaste me fasal `c` ke `k` se kam gates hon to `-1` print karo.

Function `kthGates(n, parent, crop, queries)` likho (Python aur C me: `kth_gates`) jo jawab kram se lautaye.
