Ek shahar me `n` library branches hain. Shuru me koi do branches connected nahi hain. `h` holdings hain: `j`-th holding batati hai ki branch `hb[j]` ke paas title `ht[j]` ki copy hai. `r` readers intezaar me hain: `i`-th reader branch `rb[i]` par registered hai aur use title `rt[i]` chahiye.

Phir `m` courier links khulte hain, din `1, 2, ..., m` me har din ek. Din `d` ka link branches `a[d]` aur `b[d]` ko hamesha ke liye jod deta hai. Do branches connected hain agar khule links se ek se doosri tak ja sakte ho.

Reader ko kitaab us pehle din milti hai jab uski branch se connected kisi branch (uski apni bhi gini jaati hai) ke paas us title ki copy ho. Ek copy kitne bhi readers ko serve kar sakti hai.

**Har reader ke liye batao ki use kis din kitaab milti hai.** Agar uski apni branch ke paas shuru se title hai to `0`, aur kabhi na mile to `-1`.

Function `servedDays(n, hb, ht, rb, rt, a, b)` likho (Python aur C me: `served_days`) jo har reader ke liye ek number de.
