**Diye hue padosi XORs se match karne wali, sabse chhote total wali `n` shade numbers ki row lautao.** Agar kai rows ka total sabse chhota hai, to wo row do jiska pehla shade sabse chhota ho.

Har shade ek non-negative integer hai. Har padosi jode ka `d[i] = shade[i] ^ shade[i+1]` diya hai, jahan `^` bitwise XOR hai. Kai rows in numbers se match karti hain.

Function `restoreRow(n, d)` likho (Python aur C me: `restore_row`) jo `n` shades left se right lautaye.
