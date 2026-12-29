Tumhe har minute ki voltage readings `v[1], v[2], ..., v[n]` di hain. Lagaatar readings ka stretch `l..r` (`l ≤ r`) **steady** hai agar

`max(v[l..r]) − min(v[l..r]) ≤ d`

Akeli reading hamesha steady hai.

**Kitne steady stretches hain, print karo.** Alag minute par shuru ya khatam hone wale stretches alag hain, chahe readings same dikhein.

`countSteady(v, d)` function likho (Python aur C me: `count_steady`) jo ye ginti lautaaye. `10^5` readings par lagbhag `5 · 10^9` stretches hain: ginti ke liye 64-bit integer chahiye, aur ek ek check karna bahut slow hai.
