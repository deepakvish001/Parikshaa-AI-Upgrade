Ring par `n` stations hain: station `i` ke baad `i + 1`, aur station `n` ke baad station `1`. Theek `k` stations **junctions** hain, number `j[1] < j[2] < ... < j[k]`. Har minute station `i` par baitha sawaar teen me se ek kaam karta hai:

- `a[i]` percent probability se ring ke agle station par jaata hai;
- `b[i]` percent probability se link line se junction number `h[i]`, yaani station `j[h[i]]` par jaata hai;
- warna utar jaata hai, aur sawari khatam.

Har kaam theek ek minute leta hai, aakhri wala bhi.

**Har junction ke liye batao ki wahan se shuru karne par sawari khatam hone me expected kitne minute lagte hain.** Expected matlab probability wala average. Har value fraction `p/q` hai; `p * q^(-1)` modulo `998244353` do, jahan `q^(-1)` ko `q` se multiply karne par `1` milta hai.

Function `rideMinutes(n, junctions, a, b, h)` likho (Python aur C me: `ride_minutes`) jo `k` values lautaye.
