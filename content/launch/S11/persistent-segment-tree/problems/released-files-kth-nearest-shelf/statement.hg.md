State Archive ke ek lambe corridor me `n` shelves ek line me hain, number `1` se `n`. Shelf `i` par ek file hai jo saal `y[i]` me seal hui thi. Jis visitor ke paas saal `Y` ka pass hai, wo file tabhi padh sakta hai jab `y[i] ≤ Y` ho.

`q` visitors hain, har ek alag. Visitor shelf `p` se shuru karta hai aur `k` files padhna chahta hai. Shelf `p` se wo dono taraf ja sakta hai. **Pahunch** `D` ka matlab hai `p - D` se `p + D` tak ki wo saari shelves jo maujood hain.

**Har visitor ke liye sabse chhoti pahunch `D` batao jisme kam se kam `k` aisi files hon jo wo padh sakta hai, ya `-1` agar poore corridor me `k` se kam aisi files hain.**

Function `walkDistance(n, y, q, p, year, k)` likho (Python aur C me: `walk_distance`) jo jawab kram se lautaye. `year[i]` visitor `i` ke pass ka saal `Y` hai.
