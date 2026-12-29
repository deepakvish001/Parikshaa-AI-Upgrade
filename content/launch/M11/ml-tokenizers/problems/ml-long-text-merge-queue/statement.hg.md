Bahut lambi symbol row ko **merge table** (BPE) se encode karo, har rule ke liye row dobara padhne se bahut tez.

Rule number $r$ (uska **rank**, 0 se) `left[r]` ke baad `right[r]` ko is number wale naye symbol me jodta hai:

$$\text{new} = \text{base} + r$$

Jodne ka niyam:

1. Row ke saare padosi pairs dekho aur table me **sabse kam rank** wala dhoondo.
2. Wo pair jahan jahan hai **har** jagah baayein se daayein jodo. Ek symbol share karne wali jagahen dono nahi jud sakti: rule `a a` ke saath `a a a` me pehle do judte hain aur teesra rehta hai.
3. Nayi row se phir shuru karo, jab tak koi padosi pair table me na ho.

Bilkul yahi karne wala program har use hue rule ke liye poori row dobara padhta hai. Answers sahi hain, par hazaaron rules wale 100000 symbols ka roll raat bhar chalta hai. Tumhare function ko **wahi row** ek second ke aas paas deni hai.

**`merge_roll(ids, left, right, base)` likho.** `ids` `(n,)` shape ka 1-D `int64` array hai, symbols 0 se `base - 1`. `left` aur `right` `(m,)` shape ke 1-D `int64` arrays; `m` 0 bhi ho sakta hai. Rule `r` sirf `base + r` se chhote symbols use karta hai, aur table me koi pair do baar nahi. Aakhri row 1-D integer array me return karo. Inputs ko mat badalna.
