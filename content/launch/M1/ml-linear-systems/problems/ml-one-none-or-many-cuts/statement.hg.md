Ek carpenter lambi beam par `n` cuts lagata hai. Har cut ki ek position hai, chalk line se naapi hui: daayein positive, baayein negative. Positions kho gayi hain, par `m` clues wali ek parchi bachi hai. Clue $i$ kehta hai

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

jahan $x_j$ cut $j$ ki position hai aur clue ke saare numbers whole numbers hain. Parchi khud ko dohra sakti hai, aur khud ko kaat bhi sakti hai.

**`read_the_slip(A, b)` likho.** `A` ek `m × n` integer array hai aur `b` length `m` ka 1-D integer array. Ek pair return karo:

- `("one", x)` jab positions ka theek ek set har clue par baithe; `x` length `n` ka 1-D float array hai;
- `("none", None)` jab positions ka koi set har clue par na baithe;
- `("many", f)` jab ek se zyada set baithein. Yahan `f` un cuts ki ginti hai jinki position tum khud chun sakte ho; uske baad baaki sab tay ho jaate hain.

Positions fraction bhi ho sakti hain. Kisi clue ke left side par sirf zeros ho sakte hain. `m`, `n` se chhota, barabar ya bada ho sakta hai. NumPy ke taiyaar calls ki ijaazat hai. Inputs ko mat badalna.

Floats se hisaab karo to jis value ka size `0.0000001` ya kam ho use 0 maano. Agar har baar milne wala sabse bada number divisor lo, to koi test is seema ke paas nahi aata.
