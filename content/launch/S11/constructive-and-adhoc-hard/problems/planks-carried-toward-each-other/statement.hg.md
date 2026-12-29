`n` bays ke takhte `c_i` se `e_i` tak sabse kam moves me le jao, ya batao ki ye nahi ho sakta.

- Bays line me hain, `1` se `n`.
- Ek **move** bay `i` aur bay `j` (`i < j`) se ek-ek takhta chunta hai. Ek `i+1` me jaata hai, doosra `j−1` me. Aur koi tareeka nahi.

Moves group me likho: line `p q h` matlab lagataar `h` moves, bay `p` aur bay `q` ke ek-ek takhte se, inhi do takhton ko `h` bays ek doosre ki taraf le jaate hue. Har ek move `i < j` maane. Zyada se zyada `200000` lines. Koi bhi sabse achha plan chalega.

Function `carryPlanks(c, e)` likho (Python aur C me: `carry_planks`). **Moves ki ginti aur lines ki list return karo, ya na ho sake to kuch nahi (Python `None`, C `-1`).** C me lines `from_left`, `from_right`, `steps` me, unki ginti `lines` me likho aur moves ki ginti lautao.
