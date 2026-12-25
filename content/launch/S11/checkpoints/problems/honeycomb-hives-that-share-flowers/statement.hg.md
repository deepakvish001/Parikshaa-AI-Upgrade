Beekeepers ki ek cooperative apni zameen ko honeycomb ki tarah banati hai: hexagonal cells se bhara ek plane. Har cell ka naam do integers `(a, b)` hai. Wo theek chhe cells ko chhoota hai:

`(a+1, b)`, `(a-1, b)`, `(a, b+1)`, `(a, b-1)`, `(a+1, b-1)`, `(a-1, b+1)`.

Do cells ki doori ek se doosre tak ke sabse kam steps hain, jahan ek step chhoone wale cell par jaata hai.

`n` chhatte (hives) hain. Hive `i` cell `(a[i], b[i])` me hai, aur uski makkhiyan har us cell par jaati hain jiski doori usse zyada se zyada `r[i]` hai. Do hives **phool baantte hain** agar kam se kam ek cell par dono ki makkhiyan jaati hain.

**Phool baantne wale hives ke pairs gino.**

Function `sharingPairs(a, b, r)` likho (Python aur C me: `sharing_pairs`) jo ye ginti lautaye.
