Bazaar me har namak trader ke paas ek seal hai jis par ek number hai. Trader `i` ka number `a_i` hai. Alag traders ka number ek jaisa ho sakta hai.

Bazaar me chhaon ke tent ka ek ajeeb niyam hai. Trader `i` aur `j` ke beech `a_i xor a_j` (bitwise exclusive or) lambai ki rassi honi chahiye. Teen traders ka tent unki teen rassiyon ka triangle hai. Tent tabhi khada hota hai jab wo **real triangle** ho: har rassi baaki do ke jod se strictly chhoti ho. Yaani 0 lambai ki rassi, ya do rassiyan jo milkar sirf teesri ke barabar hain, tent nahi banati.

**Teen traders ke wo groups gino jinki rassiyan real triangle banati hain.** Group ke andar kram se fark nahi padta. Do groups alag hain agar koi trader sirf ek me hai, chahe numbers ek jaise hon.

Function `ropeTriples(n, a)` likho (Python aur C me: `rope_triples`) jo ye ginti lautaye.
