Ek crystal socho jiska koi ant nahi: har point `(x, y, z)` par, jahan coordinates whole numbers hain, ek atom hai. Coordinates negative bhi ho sakte hain.

**Sub-crystal** in atoms ka aisa set `S` hai ki:

- atom `(0, 0, 0)` `S` me hai;
- agar atoms `P` aur `Q` `S` me hain, to `P + Q` aur `P - Q` bhi `S` me hain (jodna ya ghatana har coordinate par alag se).

`S` ki copy ko kisi bhi whole-number step se khiska sakte ho. `S` ki **thinness** un khiski hui copies ki ginti hai, khud `S` ko milakar, jo saath me crystal ke har atom ko theek ek baar cover karti hain. Poore crystal ki thinness `1` hai. Even `x` wale atoms ek sub-crystal banate hain jiski thinness `2` hai. Jis set ko anginat copies chahiye, jaise atoms ki ek akeli line, wo yahan nahi gina jaata.

Sub-crystal **enlarged** hai agar koi whole number `k ≥ 2` uske saare atoms ke teeno coordinates ko divide karta hai. Jaise wo atoms jinke `x`, `y` aur `z` teeno even hain, ek enlarged sub-crystal banate hain jiski thinness `8` hai.

**Un sub-crystals ko gino jinki thinness `n` se zyada nahi hai aur jo enlarged nahi hain.** Do sub-crystals alag hain agar unke atoms ke sets alag hain, chahe ek ko ghumane par doosra ban jaaye. Jawab modulo `10^9 + 7` do.

Function `countSubCrystals(n)` likho (Python aur C me: `count_sub_crystals`) jo ye ginti lautaye.
