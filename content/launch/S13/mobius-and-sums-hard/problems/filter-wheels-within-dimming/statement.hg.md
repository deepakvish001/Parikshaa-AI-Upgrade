**`k` slots wale wo alag wheels gino jinki strengths ka product `n` se zyada na ho, modulo `10^9 + 7`.**

Wheel me gole me `k` slots, har ek me ek filter. Filter ki **strength** whole number hai, kam se kam `1`: strength `s` light ko `s` guna kamzor karti hai (`1` saaf glass). Light saare `k` filters se guzarti hai, to wheel strengths ke **product** jitna kamzor karta hai.

Do wheels **same** hain agar ek ko ghumakar doosra bane. Palat nahi sakte.

`k = 3`, `n = 4` par `5` wheels hain: `1 1 1`, `1 1 2`, `1 1 3`, `1 1 4` aur `1 2 2`.

`countWheels(k, n)` likho (Python aur C me: `count_wheels`) jo ye ginti lautaye.
