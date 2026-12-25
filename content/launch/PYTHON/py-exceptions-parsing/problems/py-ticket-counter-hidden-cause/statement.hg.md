Ek chhote railway station par ticket machine hai. Use har line mein ek type ki hui request milti hai, jaise `agra 3`: station ka naam aur seats ki ginti. Requests aksar galat type hoti hain, aur clerk ko in sab ke liye **ek hi tarah ka error** chahiye, par asli Python error kho na jaaye.

**Exception class `BookingError` (`Exception` ki subclass) aur function `fare_for(fares, request)` likho.** `fares` ek dict hai: station ke naam se ek seat ka kiraya. Request ko spaces par todo. Kiraya guna seats return karo, ya `BookingError` raise karo **pehli** milne wali dikkat ke message ke saath:

1. 2 se kam words: `short request`, wajah `IndexError`;
2. 2 se zyada words: `long request`, koi wajah nahi;
3. station `fares` mein nahi: `unknown station`, wajah `KeyError`;
4. seat wale word ko `int()` nahi leta: `bad seat count`, wajah `ValueError`;
5. number 1 se chhota: `no seats`, koi wajah nahi.

"Wajah" ka matlab hai error ka `__cause__` wahi low-level error ho. Tumhare code ke aas paas ka program message aur `__cause__` ke type ka naam print karta hai (wajah na ho to `NoneType`).
