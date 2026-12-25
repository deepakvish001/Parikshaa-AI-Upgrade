Ek badhai ke paas lakdi ka gol frame hai jiske charon taraf `n` screws hain. Screw `i` aur screw `i+1` padosi hain, aur screw `n` aur screw `1` bhi.

Har screw ke sir par ek dial hai jiske nishaan `0, 1, ..., m−1` hain. Screw `i` abhi nishaan `a_i` dikhata hai. Uske driver ke do sire hain, isliye **ek turn hamesha do padosi screws ko ek saath ek-ek nishaan aage ghumata hai**. Nishaan `m−1` ke baad nishaan `0` aata hai.

**Kam se kam turns me har screw ko nishaan `0` par lao, ya batao ki ye nahi ho sakta.** Batao ki har padosi jode ko kitni baar ghumana hai: jodi `i` yaani screws `i` aur `i+1`, aur jodi `n` yaani screws `n` aur `1`. Koi bhi sabse achha jawab chalega.

Function `screwTurns(n, m, a)` likho (Python aur C me: `screw_turns`) jo `n` ginti lautaye, ya na ho sake to empty list (C me: `NULL`).
