Ek laser lab gol filter wheels banati hai. Wheel me gole me `k` slots hain, aur har slot me ek crystal filter hai. Filter ki **strength** ek whole number hai, kam se kam `1`. Strength `s` wala filter light ko `s` guna kamzor karta hai, yani strength `1` wala filter bas saaf glass hai.

Light ek ke baad ek saare `k` filters se guzarti hai. Isliye wheel use saari strengths ke **product** jitna kamzor karta hai. Lab sirf wahi wheels chalati hai jinka product `n` se zyada nahi hai.

Do wheels **same** hain agar ek ko ghumakar doosra ban sakta hai. Wheel ko palat nahi sakte.

**`k` slots aur `n` se zyada nahi product wale alag wheels gino.** Jawab modulo `10^9 + 7` do.

Jaise `k = 3` aur `n = 4` par `5` wheels hain. Gole me likhne par wo `1 1 1`, `1 1 2`, `1 1 3`, `1 1 4` aur `1 2 2` hain.

Function `countWheels(k, n)` likho (Python aur C me: `count_wheels`) jo ye ginti lautaye.
