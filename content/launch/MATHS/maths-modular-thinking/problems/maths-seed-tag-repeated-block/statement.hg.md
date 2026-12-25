Ek farm par machine beej ki bori ka tag number banati hai: digits ka ek hi block `s` theek `r` baar chhaapti hai, ek ke turant baad ek. Jaise block `27` ko 3 baar chhaapne par tag `272727` banta hai. Block zeros se shuru ho sakta hai, aur wo zeros bhi chhapte hain.

Godown me `m` bins hain, `0` se `m - 1` tak. Bori us bin me jaati hai jiska number **tag number ko `m` se divide karne ka remainder** hai.

**Bori ka bin batao.**

Function `binNumber(block, r, m)` likho (Python aur C me: `bin_number`) jo bin lautaye. Block text ke roop me milta hai.
