`n` shelves ek line me hain, number `1` se `n`, aur shelf `i` par ek file hai jo saal `y[i]` me seal hui thi. Saal `Y` ke pass wala visitor file tabhi padh sakta hai jab `y[i] ≤ Y` ho. Shelf `p` ke aaspaas **pahunch** `D` ka matlab hai `p - D` se `p + D` tak ki wo saari shelves jo maujood hain.

**`q` visitors me se har ek, jo shelf `p` se shuru karke `k` files chahta hai, uske liye sabse chhoti pahunch `D` batao jisme kam se kam `k` aisi files hon jo wo padh sakta hai, ya `-1` agar poore corridor me `k` se kam aisi files hain.**

Function `walkDistance(n, y, q, p, year, k)` likho (Python aur C me: `walk_distance`) jo jawab kram se lautaye. `year[i]` visitor `i` ke pass ka saal `Y` hai.
