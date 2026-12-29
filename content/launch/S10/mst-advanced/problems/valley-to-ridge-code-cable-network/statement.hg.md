Jab cable sirf valley hut ko ridge hut se jod sakti hai, tab saari huts jodne ka sabse kam kharch nikaalo.

**Valley** me `p` huts hain, codes `x[1..p]`, aur **ridge** par `q` huts, codes `y[1..q]`. Alag huts ka code same ho sakta hai.

Cable **ek valley hut aur ek ridge hut** ko jodti hai. Uska kharch `x[i] XOR y[j]` hai, jahan XOR bitwise exclusive or hai. Do valley huts seedhe kabhi nahi judti, aur do ridge huts bhi nahi.

**Saari `p + q` huts jud jaayein (doosri huts ke zariye bhi), uska sabse kam total kharch lautao.**

Function `xorCable(p, q, x, y)` likho (Python aur C me: `xor_cable`).
