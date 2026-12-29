`agra 3` (station aur seats) jaisi type ki hui ticket request ki har dikkat ko **ek hi tarah ka error** banao, aur asli Python error ko bachao.

**Exception class `BookingError` (`Exception` ki subclass) aur function `fare_for(fares, request)` likho.** `fares` station ke naam se ek seat ke kiraye ka dict hai. Request ko spaces par todo. Kiraya guna seats **return karo**, ya `BookingError` raise karo **pehli** milne wali dikkat ke message ke saath:

1. 2 se kam words: `short request`, wajah `IndexError`;
2. 2 se zyada words: `long request`, koi wajah nahi;
3. station `fares` me nahi: `unknown station`, wajah `KeyError`;
4. seat wale word ko `int()` nahi leta: `bad seat count`, wajah `ValueError`;
5. number 1 se chhota: `no seats`, koi wajah nahi.

"Wajah" matlab error ka `__cause__` wahi low-level error ho. Tumhare code ke aas paas ka program message aur `__cause__` ke type ka naam print karta hai (wajah na ho to `NoneType`).
