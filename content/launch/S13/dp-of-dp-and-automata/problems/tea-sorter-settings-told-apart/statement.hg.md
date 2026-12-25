Ek tea garden me ek sorting machine hai jiski `n` settings hain, number `1` se `n` tak. Har setting me uska lamp ya to on hai ya off. Machine `m` type ki pattiyan leti hai. Jab machine setting `s` me ho aur type `j` ki patti andar jaaye, to machine setting `go[s][j]` par chali jaati hai, jo khud `s` bhi ho sakti hai.

Tumhe is machine ki do copies milti hain, ek setting `a` me aur doosri setting `b` me. Tum dono me pattiyon ki same row daalte ho aur dono lamps sirf ek baar dekhte ho, aakhri patti ke baad. Row **`a` aur `b` ko alag batati hai** agar ek lamp on hai aur doosra off. Row khaali bhi ho sakti hai: tab lamps turant dekhte ho.

Do alag settings ke pair ka **cost** us sabse chhoti row ki length hai jo unhe alag batati hai. Kuch pairs ko koi bhi row alag nahi bata sakti.

**Saare pairs `a < b` par, un pairs ke costs ka sum batao jinhe alag bataya ja sakta hai, aur un pairs ki ginti bhi jinhe nahi bataya ja sakta.**

Function `tellApart(n, m, lamp, go)` likho (Python aur C me: `tell_apart`) jo ye do numbers lautaye.
