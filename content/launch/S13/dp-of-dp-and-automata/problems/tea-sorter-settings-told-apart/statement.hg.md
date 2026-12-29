**Settings ke saare pairs `a < b` par, alag bataye ja sakne wale pairs ke costs ka sum batao, aur un pairs ki ginti bhi jinhe nahi bataya ja sakta.**

- Machine ki `n` settings hain, number `1` se `n`. Har setting me lamp on hai ya off.
- Wo `m` type ki pattiyan leti hai. Setting `s` me type `j` ki patti machine ko setting `go[s][j]` par le jaati hai, jo khud `s` bhi ho sakti hai.
- Do copies lo, ek setting `a` me aur doosri `b` me. Dono me pattiyon ki same row daalo aur dono lamps sirf ek baar dekho, aakhri patti ke baad.
- Row **`a` aur `b` ko alag batati hai** agar ek lamp on hai aur doosra off. Row khaali bhi ho sakti hai: tab lamps turant dekhte ho.
- Pair ka **cost** us sabse chhoti row ki length hai jo unhe alag batati hai. Kuch pairs ko koi bhi row alag nahi bata sakti.

Function `tellApart(n, m, lamp, go)` likho (Python aur C me: `tell_apart`) jo ye do numbers lautaye.
