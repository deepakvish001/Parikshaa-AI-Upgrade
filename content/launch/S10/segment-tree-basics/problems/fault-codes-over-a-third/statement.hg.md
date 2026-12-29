Updates ke saath, wo codes batao jo meters `l` se `r` ke ek-tihai se zyada par hain.

`n` meters ek line me hain, meter `i` code `c[i]` dikhata hai. Code kisi stretch me **widespread** hai agar uske **strictly ek-tihai se zyada** meters wo dikhayein.

`q` events hain, kram se:
- `1 i x`: meter `i` ab `x` dikhata hai.
- `2 l r`: **meters `l` se `r` me saare widespread codes print karo**, chhote pehle. Koi na ho to `-1`.

Jaise 6 meters me code kam se kam 3 par hona chahiye. Do theek ek-tihai hai, to kaafi nahi.

Function `commonCodes(code, events)` likho (Python aur C me: `common_codes`) jo har type 2 event ke widespread codes ki list lautaye. Koi na ho to list khaali.
