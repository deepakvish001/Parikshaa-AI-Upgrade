Hospital ki shuttle train `n` stations ke ring par chalti hai. Station `i` ke baad `i + 1` aata hai, aur station `n` ke baad station `1`. Theek `k` stations **junctions** hain, jinke number `j[1] < j[2] < ... < j[k]` hain.

Har minute, station `i` par baitha patient teen me se ek kaam karta hai:

- `a[i]` percent probability se ring ke agle station tak jaata hai;
- `b[i]` percent probability se link line pakad kar junction number `h[i]` par, yaani station `j[h[i]]` par jaata hai;
- warna utar jaata hai, aur sawari khatam.

Inme se har kaam theek ek minute leta hai, aakhri wala bhi.

**Har junction ke liye batao ki wahan se shuru karne wale patient ki sawari khatam hone me expected kitne minute lagte hain.** Expected number matlab saare possible safar ka average, har ek apni probability ke weight ke saath.

Har value ek fraction `p/q` hai. `p * q^(-1)` modulo `998244353` do, jahan `q^(-1)` ko `q` se multiply karne par `1` milta hai.

Function `rideMinutes(n, junctions, a, b, h)` likho (Python aur C me: `ride_minutes`) jo `k` values lautaye.
