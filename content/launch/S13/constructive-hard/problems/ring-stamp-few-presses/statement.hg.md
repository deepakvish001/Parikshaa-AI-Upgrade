**Stamp ke zyada se zyada `K` turns chuno taaki ring ka har peg kam se kam ek baar range.** Agar kai jawab hon, to koi bhi ek print karo.

- Ring me `m` pegs gol ghere me hain, number `0` se `m - 1`. Peg `m - 1` ke baad phir peg `0` aata hai.
- Stamp me `n` daant hain, jagah `p[0], p[1], ..., p[n-1]` par.
- Turn `t` (`0 ≤ t < m`) wala press saare `i` ke liye pegs `(p[i] + t) mod m` ko rang deta hai. Ek peg kai baar rang sakta hai.
- Guarantee hai ki `K ≥ (m / n) · (1 + ln n) + 1`, jahan `ln` natural logarithm hai. Itna hamesha kaafi hota hai.
- Presses ki sabse kam ginti dhoondhna zaroori nahi.

Function `stampRing(m, p, K)` likho (Python aur C me: `stamp_ring`) jo turns lautaye.
