Meera ne `n` dots ka ek rangoli border banaya tha. Har dot ka ek **shade number** tha, ek non-negative integer. Paani se rang dhul gaye, par uski notebook me har padosi jode ka ek number bacha hai: `d[i] = shade[i] ^ shade[i+1]`, jahan `^` bitwise XOR hai.

Notebook se kai rows match karti hain. Meera shade number ke hisaab se powder kharidti hai, isliye use wo row chahiye jiske **saare shades ka total sabse chhota ho**.

**Wo row lautao.** Agar kai rows ka total sabse chhota hai, to wo row do jiska pehla shade sabse chhota ho.

Function `restoreRow(n, d)` likho (Python aur C me: `restore_row`) jo `n` shades left se right lautaye.
