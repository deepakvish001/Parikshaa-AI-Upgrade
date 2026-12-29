**Har start square ke liye kam se kam chips batao jinse Asha bidding game me pawn ko pakka square `n` tak le ja sake.** `n` squares aur unke beech `m` arrows hain. Bunty use rokna chahta hai.

Kul `t` chips hain. Kuch Asha ke paas, baaki saare Bunty ke paas. Har round me:

- Asha ek poora number `b` bid karti hai, `0` se uske paas ke chips tak.
- Bunty maan sakta hai. Tab Asha use `b` chips deti hai, aur **Asha** apni pasand ke arrow par pawn chalati hai.
- Ya Bunty ek **bada** poora number `c` bolta hai, jo uske chips se zyada nahi. Tab wo Asha ko `c` chips deta hai, aur **Bunty** apni pasand ke arrow par pawn chalata hai.

Pawn square `n` par aate hi Asha jeetti hai. Wo haarti hai agar pawn kisi aur square par ho jahan se koi arrow nahi nikalta, ya game hamesha chalta rahe.

Agar saare `t` chips se bhi pakka nahi, to us square ka jawab `-1` hai.

`fewestChips(n, m, t, a, b)` likho (Python aur C me: `fewest_chips`), jahan arrow `i` `a[i]` se `b[i]` tak jaata hai. Ye `n` jawab lautata hai.
