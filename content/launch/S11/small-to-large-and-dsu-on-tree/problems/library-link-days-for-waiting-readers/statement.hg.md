`n` branches hain, shuru me connected nahi. Holding `j` batati hai ki branch `hb[j]` ke paas title `ht[j]` ki copy hai. `r` me se reader `i` branch `rb[i]` par hai aur use title `rt[i]` chahiye. Phir har din `d = 1, 2, ..., m` ek link branches `a[d]` aur `b[d]` ko hamesha ke liye jodta hai.

**Har reader ke liye batao ki use kis din kitaab milti hai.** Uski apni branch ke paas shuru se title ho to `0`, aur kabhi na mile to `-1`.

- Reader ko kitaab us pehle din milti hai jab uski branch se connected kisi branch (apni bhi gini jaati hai) ke paas us title ki copy ho.
- Do branches connected hain agar khule links se ek se doosri tak ja sakte ho.
- Ek copy kitne bhi readers ko serve kar sakti hai.
- Kul `h` holdings hain.

Function `servedDays(n, hb, ht, rb, rt, a, b)` likho (Python aur C me: `served_days`) jo har reader ke liye ek number de.
