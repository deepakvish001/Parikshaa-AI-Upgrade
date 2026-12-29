Board din `0` par `1 mod m` dikhata hai. Har agli subah number `x` ko `(a · x) mod m` se badla jaata hai, yani `a · x` ko `m` se divide karne ka remainder. Kuch din baad ye dohrane lagta hai.

**Har case me `s` batao, wo pehla din jiska number baad me phir aata hai, aur `p`, sabse kam din jinke baad wo phir aata hai.** `a` aur `m` me common factor ho sakta hai, isliye din `0` wala number shayad kabhi wapas na aaye.

Function `noticeCycle(a, m)` likho (Python aur C me: `notice_cycle`) jo `s` aur `p` lautaye.
