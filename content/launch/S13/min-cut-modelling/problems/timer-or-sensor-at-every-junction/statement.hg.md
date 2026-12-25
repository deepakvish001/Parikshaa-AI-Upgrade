Sheher apne `n` junctions me se har ek ke liye naya signal controller khareedta hai. Controller do tarah ka hota hai: **timer** ya **sensor**. Junction `i` par timer ka daam `timer[i]` rupaye hai aur sensor ka `sensor[i]` rupaye.

`m` two-way roads hain. Traffic police ki har road ke liye ek ichchha hai:

- kind `0`: road ke dono siron ke junctions par **ek hi** tarah ka controller ho;
- kind `1`: road ke dono siron ke junctions par **alag** tarah ke controllers ho.

Agar kisi road ki ichchha poori nahi hoti, to sheher us road ke liye ek baar `w` rupaye fine deta hai.

Ye ichchhayein ek purane plan se aayi hain, isliye ek doosre ko kabhi nahi kaat-ti: roads ke har band loop par kind `1` wali roads ki ginti even hoti hai. Do junctions ke beech do roads bhi ek loop banati hain.

**Har junction ke liye controller chuno taaki saare daam aur fines ka total sabse kam ho, aur wo total print karo.**

Function `cheapestSignals(n, timer, sensor, roads)` likho (Python aur C me: `cheapest_signals`) jo sabse chhota total lautaye.
