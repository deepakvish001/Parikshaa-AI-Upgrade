**Wo fraction `p/q` (positive integers) dhoondho jo kam se kam `a/b` ho aur `c/d` se strictly chhota ho, jiska `q` sabse chhota ho, aur unme `p` sabse chhota; saath me neeche wale tree ke root se us tak ke moves gino.**

**Stern-Brocot tree**: bounds `0/1` aur `1/0` se shuru karo. Bounds `l/r` aur `u/v` ka **mediant** `(l + u)/(r + v)` hai. Root mediant `1/1` hai. Mediant se **left move** use naya upper bound banata hai, **right move** naya lower bound, aur agla mediant liya jaata hai. Har positive fraction theek ek baar, lowest terms me aati hai.

Function `gateRatio(a, b, c, d)` likho (Python aur C me: `gate_ratio`) jo `p`, `q` aur moves lautaye.
