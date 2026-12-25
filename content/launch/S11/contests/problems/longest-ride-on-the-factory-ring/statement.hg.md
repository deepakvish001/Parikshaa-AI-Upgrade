Ek rocket factory me `m` bays wala gol (ring) conveyor hai, bays clockwise `1` se `m` tak numbered hain, to bay `m` ke baad bay `1` aata hai. `n ≤ m` nozzles hain. Nozzle `i` ring par bay `p_i` par rakha jaata hai. Wo clockwise `0` ya zyada bays chal sakta hai aur phir kisi bay par utaar liya jaata hai. **Do nozzles ek hi bay par nahi utaare ja sakte.** Ek hi bay par kai nozzles rakhe ja sakte hain, aur chalte nozzles ek doosre ko kabhi nahi rokte.

Agar har nozzle zyada se zyada `K` bays chale, to `K` ko kaafi (enough) kahenge. Phir plan `q` baar badalta hai: har change ek nozzle ka starting bay badalta hai, aur ye badlav aage ke sab changes me bana rehta hai.

**Har change ke baad sabse chhota kaafi `K` nikalo.**

Function `longestRides(m, p, changes)` likho (Python aur C me: `longest_rides`). `changes` me `(i, y)` pairs hain: nozzle `i` ab bay `y` se shuru karta hai. Har change ke liye ek number lautao.
