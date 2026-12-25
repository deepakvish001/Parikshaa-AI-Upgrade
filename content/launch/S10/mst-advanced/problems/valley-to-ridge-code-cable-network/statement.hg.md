Ek tunnel company radio huts jodti hai. **Valley** me `p` huts hain jinke codes `x[1..p]` hain, aur **ridge** par `q` huts hain jinke codes `y[1..q]` hain. Alag huts ka code same ho sakta hai.

Cable **ek valley hut aur ek ridge hut** ko jod sakti hai. Uska kharcha `x[i] XOR y[j]` hai, jahan XOR bitwise exclusive or hai. Do valley huts seedhe kabhi nahi jud sakte, aur do ridge huts bhi nahi.

**Cables ka sabse kam total kharcha batao jisse saare `p + q` huts jud jaayein,** chahe doosre huts se hokar.

Function `xorCable(p, q, x, y)` likho (Python aur C me: `xor_cable`) jo ye kharcha lautaye.
