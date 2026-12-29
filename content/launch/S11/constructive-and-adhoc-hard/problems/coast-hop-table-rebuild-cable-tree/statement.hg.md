Coast lighthouses ke beech ki distance table se mel khaane wala tree network dobara banao, ya bolo ki table galat hai.

- Network me `k` **coast lighthouses**, numbers `1..k`, aur kuch **inner towers** the, cables se tree me jude: kisi bhi do towers ke beech theek ek raasta.
- Har coast lighthouse par **theek ek** cable; har inner tower par **kam se kam do**.
- `d[i][j]` coast lighthouses `i` aur `j` ke raaste par cables ki ginti hai. Inner towers kitne the, pata nahi.

Inner towers ko `k+1, k+2, ..., N` number kisi bhi tarah do. Koi bhi sahi network chalega.

Function `coastNetwork(k, d)` likho (Python aur C me: `coast_network`). **Cables towers ke pairs ki tarah return karo, ya aisa network na ho to empty list.** C me ye ends `eu` aur `ev` me likhta hai aur cables ki ginti lautata hai (na ho to 0).
