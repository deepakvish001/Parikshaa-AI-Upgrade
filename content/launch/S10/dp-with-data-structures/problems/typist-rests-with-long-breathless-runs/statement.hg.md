Farida ek printing press me typing karti hai. Aaj use `n` lines isi order me type karni hain. Line `i` me `len[i]` characters hain.

Aakhri line ko chhodkar kisi bhi line ke baad wo break le sakti hai. Line `i` ke baad break lene me `cost[i]` minute lagte hain. Do breaks ke beech (shuru se pehle break tak, aur aakhri break se ant tak bhi) wo lines ka ek **run** type karti hai. Ek run me kul `K` se zyada characters nahi ho sakte.

**Breaks ka sabse chhota total cost nikaalo.** Ek line ko toda nahi ja sakta. Agar koi line kisi bhi run me fit nahi hoti, to jawab `-1` hai.

Function `minTiredness(n, K, len, cost)` likho (Python aur C me: `min_tiredness`) jo ye number lautaye.
