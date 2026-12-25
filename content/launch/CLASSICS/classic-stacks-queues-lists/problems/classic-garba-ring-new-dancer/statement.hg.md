Navratri ki raat `n` dancers ek ring banate hain. Dancer `i` ka number `val[i]` hai aur usne dancer `after[i]` ka haath pakda hai, jo clockwise agla hai. Clockwise chalte hue numbers kabhi ghatte nahi, siwaay ek jagah ke jahan sabse bade ke baad sabse chhota aata hai (agar saare numbers barabar hain to aisi jagah hai hi nahi).

Number `x` wala naya dancer do padosiyon ke beech aana chahta hai, taaki ring order me hi rahe. Organiser dancer `start` ke paas khada hai, jo **koi bhi** dancer ho sakta hai. Agar kai gaps sahi hain, to naya dancer `start` se clockwise chalte hue milne wala **pehla sahi gap** leta hai; sabse pehla gap `start` ke theek baad wala hai.

**Nayi ring ke numbers clockwise lautao, dancer `start` se shuru karke.**

Function `joinRing(n, val, after, start, x)` likho (Python aur C me: `join_ring`).
