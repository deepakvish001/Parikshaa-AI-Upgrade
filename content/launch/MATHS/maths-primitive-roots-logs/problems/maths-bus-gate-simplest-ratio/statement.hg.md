Bus stand ka manager city buses aur village buses ka ratio `p/q` chahta hai, `p` aur `q` positive integers. Ratio `a/b` se **kam nahi** hona chahiye aur `c/d` se **strictly chhota** hona chahiye. Aisi saari fractions me se wo sabse chhote `q` wali leta hai, aur unme se sabse chhote `p` wali.

Fractions ek tree me sajayi ja sakti hain (Stern-Brocot tree). Bounds `0/1` aur `1/0` se shuru karo. Do bounds `l/r` aur `u/v` ka **mediant** `(l + u)/(r + v)` hai. Root mediant `1/1` hai. Mediant se **left move** use naya upper bound banata hai, **right move** naya lower bound, aur agla mediant liya jaata hai. Har positive fraction theek ek baar, lowest terms me aati hai.

**Har case me chuna hua `p` aur `q` print karo, aur root se `p/q` tak pahunchne ke moves ki ginti.**

Function `gateRatio(a, b, c, d)` likho (Python aur C me: `gate_ratio`) jo `p`, `q` aur moves lautaye.
