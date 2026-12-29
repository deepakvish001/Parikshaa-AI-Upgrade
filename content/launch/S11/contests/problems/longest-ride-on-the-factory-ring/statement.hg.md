Ek gol (ring) conveyor me `m` bays hain, clockwise `1` se `m` tak numbered, to bay `m` ke baad bay `1` aata hai. `n ≤ m` nozzles hain. Nozzle `i` bay `p_i` par rakha jaata hai, clockwise `0` ya zyada bays chalta hai, aur kisi bay par utaar liya jaata hai. **Do nozzles ek hi bay par nahi utaare ja sakte.** Ek bay par kai nozzles rakhe ja sakte hain, aur wo ek doosre ko kabhi nahi rokte.

`K` kaafi hai agar har nozzle zyada se zyada `K` bays chale. Phir plan `q` baar badalta hai: har change ek nozzle ka starting bay badalta hai, aur aage ke sab changes me bana rehta hai.

**Har change ke baad sabse chhota kaafi `K` nikalo.**

Function `longestRides(m, p, changes)` likho (Python aur C me: `longest_rides`). `changes` me `(i, y)` pairs hain: nozzle `i` ab bay `y` se shuru karta hai. Har change ke liye ek number lautao.
