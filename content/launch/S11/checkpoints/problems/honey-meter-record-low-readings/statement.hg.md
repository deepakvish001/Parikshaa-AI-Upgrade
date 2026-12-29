Ghoomne wale meter ke kitne record days hain aur aakhri kaunsa hai, wo batao.

- Meter `0` se `m - 1` tak ka poora number dikhata hai.
- Day `0` par `b` dikhata hai. Har agle din `a` se badhta hai, aur `m` ya zyada hone par `m` ghata diya jaata hai. To day `t` par wo `(b + a·t) mod m` dikhata hai.
- Din **record day** hai agar uski reading pehle ke saare dinon se **strictly kam** ho. Day `0` hamesha record day hai.
- Meter days `0, 1, ..., N - 1` par dekha jaata hai.

`T` alag lines ke jawab dene hain.

Function `recordLows(N, m, a, b)` likho (Python aur C me: `record_lows`). **Ek line ke liye record days ki ginti aur aakhri record day return karo.**
