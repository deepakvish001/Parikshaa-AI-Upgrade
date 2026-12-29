**Sorted circular linked list me naya number `x` daalo aur nayi ring ke numbers clockwise lautao, dancer `start` se shuru karke.**

`n` dancers ek ring banate hain. Dancer `i` ka number `val[i]` hai aur usne dancer `after[i]` ka haath pakda hai, jo clockwise agla hai. Clockwise chalte hue numbers kabhi ghatte nahi, siwaay ek jagah ke jahan sabse bade ke baad sabse chhota aata hai (saare barabar hon to aisi jagah nahi). Naya dancer do padosiyon ke beech aata hai taaki ring order me hi rahe. `start` **koi bhi** dancer ho sakta hai. Kai gaps sahi hon to `start` se clockwise chalte hue milne wala **pehla sahi gap** lo; pehla gap `start` ke theek baad wala hai.

Function `joinRing(n, val, after, start, x)` likho (Python aur C me: `join_ring`).
