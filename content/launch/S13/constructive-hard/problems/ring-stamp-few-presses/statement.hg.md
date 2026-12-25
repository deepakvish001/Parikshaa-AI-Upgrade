Kondapalli ka ek khilone banane wala bachchon ke liye lakdi ki rings banata hai. Ring me `m` pegs gol ghere me hain, jinke number `0` se `m - 1` tak hain. Peg `m - 1` ke baad phir peg `0` aata hai.

Wo pegs ko ek gol stamp se rangta hai. Stamp me `n` daant hain, jagah `p[0], p[1], ..., p[n-1]` par. Har press se pehle wo stamp ko kisi number `t` se ghumata hai, `0 ≤ t < m`. Tab press saare `i` ke liye pegs `(p[i] + t) mod m` ko rang deta hai. Ek peg kai baar rang sakta hai.

Ink `K` presses ke liye kaafi hai.

**Zyada se zyada `K` turns chuno taaki har peg kam se kam ek baar range.** Guarantee hai ki `K ≥ (m / n) · (1 + ln n) + 1`, jahan `ln` natural logarithm hai. Itna hamesha kaafi hota hai. Presses ki sabse kam ginti dhoondhna zaroori nahi. Agar kai jawab hon, to koi bhi ek print karo.

Function `stampRing(m, p, K)` likho (Python aur C me: `stamp_ring`) jo turns lautaye.
