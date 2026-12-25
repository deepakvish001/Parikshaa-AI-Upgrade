Ek auditor payment log padhta hai. Ye letters `B` (buy), `S` (sell) aur `R` (refund) ki string `s` hai, har transaction ka ek letter.

**Stretch** matlab lagataar letters ka khaali na hone wala tukda. Auditor stretch ko healthy kehta hai jab usme `B`, `S` aur `R` ki ginti ka ratio `x : y : z` ho. Matlab koi positive number `t` hai (poora hona zaroori nahi) jisse ginti theek `t·x`, `t·y` aur `t·z` ho. To `x = 2`, `y = 2`, `z = 2` par har letter ek ek baar wala stretch healthy hai.

**Healthy stretches gino.** Do stretches alag hain agar unka shuru ya ant alag jagah ho.

Function `countStretches(s, x, y, z)` likho (Python aur C me: `count_stretches`) jo ginti lautaye.
