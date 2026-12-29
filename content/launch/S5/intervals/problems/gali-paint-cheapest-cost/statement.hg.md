Ek lane metre 0 se metre `L` tak hai, aur painters ne uske hisson ke liye offers diye hain. `[0, L)` ka har metre paint karne ki sabse kam kul keemat nikaalo.

Painter `i` ka offer: wo `l` aur `r` ke beech ka koi bhi metre `c` rupaye per metre me paint karega. Offer `[l, r)` cover karta hai: metre `l` andar hai, metre `r` nahi. Yaani offer `0 6 5` metres 0, 1, 2, 3, 4 aur 5, 5 rupaye har metre ke hisaab se cover karta hai.

Kitne bhi painters ek saath kaam kar sakte hain. Har metre kisi bhi aise painter ko de sakte ho jiska offer use cover kare, isliye wo sabse saste ko jaata hai.

**Har lane ke liye sabse kam kul keemat print karo.** Koi metre kisi offer me na ho to `-1` print karo.

`cheapestPaint(L, offers)` function likho (Python aur C me: `cheapest_paint`) jo ek lane ki ye keemat lautaaye. Total `10^6 · 10^4 = 10^10` tak ja sakta hai, jo 32-bit `int` me nahi aata: 64-bit numbers use karo. Ek lane me `3 · 10^4` offers ho sakte hain, isliye lane ke har tukde ke liye har offer check karna bahut slow hai.
