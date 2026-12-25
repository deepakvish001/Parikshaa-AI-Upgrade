Ek coal face me ek line me `n` sections hain, number `1` se `n` tak. Har section apne **rate** se khodi jaati hai, tonnes per hour me. Shuru me saare rates `0` hain.

Kaam `t` hours chalta hai. Hour `i` ke shuru me foreman command `i`, yaani `(l, r, v)`, deta hai: ab se sections `l, l+1, ..., r` me se har ek ka rate `v` hai. In sections ka purana rate ab nahi ginta. Baaki sections apna rate rakhti hain. Rate tab tak rehta hai jab tak koi baad ki command use na badle, aur wo hour `i` me bhi ginta hai.

Kaam ke baad manager `q` sawaal `(l, r, a, b)` poochta hai: **hours `a` se `b` ke beech sections `l` se `r` tak se kul kitne tonnes koyla nikla?** Dono ranges me dono sire shaamil hain.

Function `coalDug(n, commands, questions)` likho (Python aur C me: `coal_dug`) jo saare jawab order me lautaye.
