Kuch islands par ek telegraph network tha. Usme `k` **coast lighthouses** the, numbers `1..k`, aur kuch **inner towers**. Cables ek tree banate the: kisi bhi do towers ke beech theek ek raasta.

- har coast lighthouse par **theek ek** cable tha;
- har inner tower par **kam se kam do** cables the.

Toofan me naksha kho gaya. Keepers ke paas bas ek table bachi: `d[i][j]` coast lighthouse `i` aur `j` ke beech ke raaste par cables ki ginti hai. Unhe ye bhi yaad nahi ki inner towers kitne the.

**Aisa network dobara banao jo poori table se mile, ya bolo ki table galat hai.** Inner towers ko `k+1, k+2, ..., N` number kisi bhi tarah do. Koi bhi sahi network chalega.

Function `coastNetwork(k, d)` likho (Python aur C me: `coast_network`) jo cables ko towers ke pairs ki tarah lautaye, ya aisa network na ho to empty list. C me ye ends `eu` aur `ev` me likhta hai aur cables ki ginti lautata hai (na ho to 0).
