Ek line me `n` deep wells hain, number `1` se `n` tak. Well `i` me paani `h[i]` metre uncha hai. Pump team ke paas `q` orders ki list hai aur wo unhe ek ke baad ek karti hai. Ek order `(k, l, r, b)` hai:

- `k = 1`, **fill**: `l` se `r` tak ka har well jisme `b` metre se kam paani hai, theek `b` metre tak bhara jaata hai. Baaki waise hi rehte hain.
- `k = 2`, **drain**: `l` se `r` tak ka har well jisme `b` metre se zyada paani hai, theek `b` metre tak khaali kiya jaata hai. Baaki waise hi rehte hain.

Team aksar jaldi me hoti hai aur ek order bhool jaati hai. Tab wells baaki saare orders se usi sequence me guzarte hain.

**`1` se `q` tak har `i` ke liye batao ki agar sirf order `i` bhoola jaaye to end me saare `n` wells ke paani ki total unchai kitni hogi.** Ye `q` cases ek doosre par asar nahi daalte: har case phir se unchaiyon `h` se shuru hota hai.

Function `totalsWithoutOne(h, orders)` likho (Python aur C me: `totals_without_one`) jo `q` totals lautaye.
