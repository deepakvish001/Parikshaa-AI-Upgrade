**`n` junctions me se har ek ke liye timer ya sensor aise chuno ki daam aur fines ka total sabse kam ho, aur wo print karo.** Junction `i` par timer `timer[i]` rupaye aur sensor `sensor[i]` rupaye ka.

`m` two-way roads hain, har ek ki ek wish:

- kind `0`: dono siron par **same** tarah ka controller;
- kind `1`: **alag** tarah ke.

Wish poori na ho to `w` rupaye fine, ek baar.

Wishes kabhi contradict nahi karti: har band loop me kind `1` roads even hoti hain. Same junctions ke beech do roads bhi loop hain.

`cheapestSignals(n, timer, sensor, roads)` likho (Python aur C me: `cheapest_signals`) jo sabse chhota total lautaye.
